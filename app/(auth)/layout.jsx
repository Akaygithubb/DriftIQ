import React from 'react'

const AuthLayout = ({children}) => {
  return (
    <div className='flex justify-center pt-40'>{children}</div>
  )
}

export default AuthLayout

//todo--->
// This AuthLayout component in React serves as a reusable layout wrapper for authentication-related pages such as login, signup, or password reset. It accepts a children prop, allowing any nested components to be passed and rendered within its layout. The layout itself uses TailwindCSS utility classes—flex justify-center pt-40—to vertically and horizontally center its content on the page. Specifically, flex enables flexbox layout, justify-center horizontally centers the content, and pt-40 adds top padding to push the content downward, likely for better visual balance or to align with a desired design aesthetic. By abstracting the layout into its own component, the code promotes reusability and keeps the overall structure of authentication pages clean and consistent across the application.