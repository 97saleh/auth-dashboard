import LoginForm from '@/components/form/LoginForm'
import React from 'react'
import styles from './auth.module.scss';

export const metadata = {
  title: "ورود به حساب کاربری"
}

const AuthPage = () => {
  return (
    <>
      <div className={styles.authpage}>
        <div className={styles.rightSide}>
          <h1 className={styles.login}>ورود</h1>
          <LoginForm />
        </div>
        <div className={styles.leftSide}></div>
      </div>
    </>
  )
}

export default AuthPage
