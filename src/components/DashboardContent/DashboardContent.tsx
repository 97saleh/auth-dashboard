'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Dashboard.module.scss';

export const metadata = {
  title: "داشبورد",
};


export default function DashboardContent() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/auth');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return <p>در حال بارگذاری...</p>;
  }

  const { firstName, lastName, phone, email } = user.formData;
  const { name, picture } = user.apiUser;

  const logout = () => {
    localStorage.removeItem('user');
    router.push('/auth');
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img src={picture.large} alt="User Avatar" style={{ borderRadius: '50%', width: 100, marginBottom: 20 }} />
        <h1>سلام {firstName} {lastName} 👋</h1>
        <p>شماره: {phone}</p>
        <p>ایمیل: {email}</p>
        <p>کاربر تصادفی: {name.first} {name.last}</p>
        <button onClick={logout} className={styles.logout}>خروج</button>
      </div>
    </div>
  );
}
