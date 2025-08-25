import { getIsLoginLoading, getLoginError, loginThunk, resetLoginError } from '@entities/user';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { Button, Card, Input } from '@shared/ui';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import type { SignInForm } from './../model';
import { signInSchema } from './../model';

export const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector(getIsLoginLoading);
  const loginError = useAppSelector(getLoginError);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = (data: SignInForm) => {
    dispatch(loginThunk({ username: data.login, password: data.password, navigate }));
  };

  useEffect(() => {
    return () => {
      dispatch(resetLoginError());
    };
  }, [dispatch]);

  return (
    <Card className="max-w-xl p-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-semibold tracking-tight text-blue-400">
          Log in to your account
        </h2>
        <p className="text-sm text-gray-500 mt-1">Enter your username and password</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Username"
          placeholder="Enter username"
          error={errors.login?.message}
          autoComplete="username"
          {...register('login')}
        />

        <div className="relative">
          <Input
            label="Password"
            placeholder="Enter password"
            type={showPassword ? 'text' : 'password'}
            error={errors.password?.message}
            autoComplete="current-password"
            {...register('password')}
          />
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute top-8 right-3 flex items-center rounded-md px-2 text-gray-500 hover:text-gray-800 focus:outline-none"
          >
            {showPassword ? (
              // eye-off
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.86-.396M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.774 3.162 10.066 7.5a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l11.544 11.544"
                />
              </svg>
            ) : (
              // eye
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.036 12.322a1 1 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.64 0 8.577 3.01 9.964 7.178.07.214.07.43 0 .644C20.577 16.49 16.64 19.5 12 19.5c-4.64 0-8.577-3.01-9.964-7.178z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            )}
          </button>
        </div>

        <Button variant="secondary" type="submit" className="w-full">
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg
                className="h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
              Loading...
            </span>
          ) : (
            'Sign in'
          )}
        </Button>
        {loginError && <div className="px-4 text-center text-md text-red-700">{loginError}</div>}
      </form>
    </Card>
  );
};
