'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import Input from '../ui/Input';
import Button from '../ui/Button';
import styles from './LoginForm.module.scss';
import PasswordInput from '../PasswordInput/PasswordInput';

const schema = z.object({
    password: z
        .string()
        .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
        .regex(/[A-Z]/, "باید حداقل یک حرف بزرگ داشته باشد")
        .regex(/[0-9]/, "باید حداقل یک عدد داشته باشد"),
    phone: z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),

});

type FormData = z.infer<typeof schema>;

export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data: FormData) => {
        setLoading(true);
        try {
            const res = await fetch('https://randomuser.me/api/?results=1&nat=us');
            const json = await res.json();
            const apiUser = json.results[0];

            const user = {
                apiUser,
                formData: data,
            };

            localStorage.setItem('user', JSON.stringify(user));
            router.push('/dashboard');
        } catch (err) {
            alert('خطا در ورود');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>


            <Input
                label="شماره موبایل"
                placeholder="مثلاً 09123456789"
                {...register('phone')}
                error={errors.phone?.message}
            />
            <PasswordInput
                label="رمز عبور"
                {...register("password")}
                placeholder="رمز عبور"
                error={errors.password?.message}
            />
            <Button type="submit" loading={loading}>
                ورود
            </Button>
        </form>
    );
}
