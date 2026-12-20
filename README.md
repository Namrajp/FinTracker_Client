# Finance Tracker

# npm packages

npm install react-router-dom, react-bootstrap, bootstrap, axios, react-toastify

## Protected private pages using Navigate component
auth/auth.jsx used var isLoggedin to false, and return logic prevents access
to private pages.

## Fundamental of Context API

### Create it at Top main.jsx -
` export const UserContext = createContext(null)
`
### Wrap the other Components with it
- wrapping example: like in App.jsx  Private pages are wrapped like:
`         <Auth>
            <Dashboard />
          </Auth>- `
- Now using Context API

` <UserContext.Provider value={{ name: "Namraj", Address: "Sydney"}}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
</UserContext.Provider>`

### Consume it at any Component 

`  const useUser = () => useContext(UserContext);
  const data = useUser()
  console.log(data)`
