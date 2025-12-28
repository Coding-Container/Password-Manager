import './App.css'

import {Component} from 'react'

import {v4 as uuidv4} from 'uuid'

class LoginForm extends Component {
  state = {
    showPasswords: false,
    website: '',
    username: '',
    password: '',
    passwordsList: [],
    searchInput: '',
    count: 0,
  }

  handleChange = e => {
    this.setState({
      [e.target.name]: e.target.value,
    })
  }

  handleSubmit = e => {
    e.preventDefault()
    // Submit logic here
    const {website, username, password} = this.state
    const newPasswordItem = {
      id: uuidv4(),
      website,
      username,
      password,
    }
    this.setState(prevState => ({
      passwordsList: [...prevState.passwordsList, newPasswordItem],
      website: '',
      username: '',
      password: '',
    }))
  }

  /*  onWebsiteEnter = event => {
    this.setState({website: event.target.value})
  }

  onUsernameEnter = event => {
    this.setState({username: event.target.value})
  }

  onPasswordEnter = event => {
    this.setState({password: event.target.value})
  }
  onSubmitAdd = event => {
    event.preventDefault()
    const {website, username, password} = this.state
    const newPasswordItem = {
      id: uuidv4(),
      website,
      username,
      password,
    }
    this.setState(prevState => ({
      passwordsList: [...prevState, newPasswordItem],
      website: '',
      username: '',
      password: '',
    }))
  }
*/

  toggleShowPasswords = () => {
    this.setState(prevState => ({showPasswords: !prevState.showPasswords}))
  }

  onSearchInputChange = event => {
    this.setState({searchInput: event.target.value})
  }

  onDeleteItem = id => {
    this.setState(prevState => ({
      passwordsList: prevState.passwordsList.filter(each => each.id !== id),
    }))
  }

  getFilteredPasswordsList = () => {
    const {passwordsList, searchInput} = this.state
    return passwordsList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )
  }

  render() {
    const {showPasswords, website, username, password, searchInput} = this.state
    const filteredPasswordsList = this.getFilteredPasswordsList()
    const count = filteredPasswordsList.length
    return (
      <div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
        />
        <div>
          <h1>Add New Password</h1>
          <form onSubmit={this.handleSubmit}>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
              />
              <input
                type="text"
                placeholder="Enter Website"
                name="website"
                value={website}
                onChange={this.handleChange}
              />
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png "
                alt="username"
              />
              <input
                type="text"
                placeholder="Enter Username"
                name="username"
                value={username}
                onChange={this.handleChange}
              />
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
              />
              <input
                type="password"
                placeholder="Enter Password"
                name="password"
                value={password}
                onChange={this.handleChange}
              />
            </div>
            <div>
              <button type="submit">Add</button>
            </div>
          </form>
          <div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
              alt="password manager"
            />
          </div>
        </div>
        <div>
          <div>
            <div>
              <h1>Your Passwords</h1>
              <p>{count}</p>
            </div>
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
              />
              <input
                type="search"
                onChange={this.onSearchInputChange}
                value={searchInput}
              />
            </div>
          </div>
          <hr />
          <div>
            <input
              type="checkbox"
              id="checkBox"
              onChange={this.toggleShowPasswords}
            />
            <label htmlFor="checkBox">Show passwords</label>
          </div>
          {filteredPasswordsList.length === 0 ? (
            <div>
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="no passwords"
              />
              <p>No Passwords</p>
            </div>
          ) : (
            <ul>
              {filteredPasswordsList.map(each => (
                <li key={each.id}>
                  <div>
                    <p>{each.username[0].toUpperCase()}</p>
                  </div>
                  <p>{each.website}</p>
                  <p>{each.username}</p>
                  <p>
                    {showPasswords ? (
                      each.password
                    ) : (
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                        alt="stars"
                      />
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => this.onDeleteItem(each.id)}
                    data-testid="delete"
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                      alt="delete"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default LoginForm
