'use client';

import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import Image from 'next/image';
import { login } from '@/services/pocket/authService';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            if (!email || !password) {
                setError('Por favor, preencha todos os campos');
                return;
            }

            if (!email.includes('@')) {
                setError('Por favor, insira um email válido');
                return;
            }

            const { token, user } = await login(email, password);

            if (typeof window !== 'undefined') {
                localStorage.setItem('access_token', token);
                localStorage.setItem('current_user', JSON.stringify(user));
            }

            // Redirecionamento opcional após login
            // router.push('/dashboard');
        } catch (err: any) {
            const message = err?.response?.data?.message || 'Erro ao realizar login. Tente novamente.';
            setError(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <Image
                        src="/brand/pj_logo.png"
                        alt="Pocket Jurídico"
                        width={80}
                        height={80}
                        className="login-logo"
                        priority
                    />
                    <h1 className="login-title">Pocket Jurídico</h1>
                    <p className="login-subtitle">Sistema Administrativo</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <Message
                            severity="error"
                            text={error}
                            style={{ marginBottom: '20px' }}
                        />
                    )}

                    <div className="form-field">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>
                        <InputText
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu@email.com"
                            disabled={isLoading}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label htmlFor="password" className="form-label">
                            Senha
                        </label>
                        <Password
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Digite sua senha"
                            disabled={isLoading}
                            required
                            toggleMask
                            feedback={false}
                        />
                    </div>

                    <Button
                        type="submit"
                        label={isLoading ? "Entrando..." : "Entrar"}
                        className="login-button"
                        disabled={isLoading}
                        loading={isLoading}
                    />
                </form>

                <div className="legal-footer">
                    <p>
                        Ao fazer login, você concorda com nossos{' '}
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            Termos de Uso
                        </a>{' '}
                        e{' '}
                        <a href="#" target="_blank" rel="noopener noreferrer">
                            Política de Privacidade
                        </a>
                        .
                    </p>
                </div>
            </div>
        </div>
    );
}

