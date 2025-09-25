'use client';

import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import { Card } from 'primereact/card';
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
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Card style={{ minWidth: 350, maxWidth: 400, width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <img
                        src="/pocket.svg"
                        alt="Pocket Jurídico Logo"
                        width={64}
                        height={50}
                        style={{ marginBottom: 8 }}
                    />
                    <h1 style={{ margin: 0, fontSize: 28 }}>Pocket Jurídico</h1>
                    <p style={{ margin: 0, color: '#888' }}>Sistema Administrativo</p>
                </div>
                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <Message
                            severity="error"
                            text={error}
                            style={{ marginBottom: '20px' }}
                        />
                    )}
                    <div className="form-field" style={{ marginBottom: 16 }}>
                        <label htmlFor="email" className="form-label" style={{ display: 'block', marginBottom: 4 }}>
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
                            style={{ width: '100%' }}
                        />
                    </div>
                    <div className="form-field" style={{ marginBottom: 20 }}>
                        <label htmlFor="password" className="form-label" style={{ display: 'block', marginBottom: 4 }}>
                            Senha
                        </label>
                        <div style={{ width: '100%' }}>
                            <Password
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Digite sua senha"
                                disabled={isLoading}
                                required
                                toggleMask
                                feedback={false}
                                inputStyle={{ width: '100%' }}
                                style={{ width: '100%' }}
                            />
                        </div>
                    </div>
                    <Button
                        type="submit"
                        label={isLoading ? "Entrando..." : "Entrar"}
                        className="login-button"
                        disabled={isLoading}
                        loading={isLoading}
                        style={{ width: '100%' }}
                    />
                </form>
                <div className="legal-footer" style={{ marginTop: 24, fontSize: 12, color: '#888', textAlign: 'center' }}>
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
            </Card>
        </div>
    );
}

