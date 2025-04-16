import { SignUp } from '@clerk/nextjs'
import React from 'react'

const SignUpPage = () => {
  return (
    <SignUp/>
  )
}

export default SignUpPage

//todo===>


  // This SignUpPage component is a simple and clean implementation of a sign-up page using Clerk for authentication in a Next.js app. It imports the SignUp component from the @clerk/nextjs package, which handles the entire sign-up flow (like form rendering, validation, user creation, etc.) out of the box. When the SignUpPage component is rendered, it directly returns the SignUp UI without any additional layout or styling—making it straightforward and minimal. This component is typically used in routes like /sign-up to allow new users to register. Wrapping this page inside a layout like AuthLayout (from your earlier example) would help center and style it consistently across your app’s auth screens.