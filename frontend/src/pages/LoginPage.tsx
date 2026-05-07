import { Alert, Button, Card, Form, Input, Tabs, Typography } from 'antd';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store';

const { Title, Text } = Typography;

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  const onLogin = async (values: { email: string; password: string }) => {
    const res = await dispatch(login(values));
    if (login.fulfilled.match(res)) navigate('/');
  };

  const onRegister = async (values: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => {
    const res = await dispatch(register(values));
    if (register.fulfilled.match(res)) navigate('/');
  };

  const submitButtonStyle = {
    height: 44,
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    border: 'none',
    boxShadow: '0 4px 12px rgba(102,126,234,0.3)',
    fontWeight: 500,
  };

  const loginForm = (
    <Form layout="vertical" onFinish={onLogin} size="large">
      <Form.Item
        name="email"
        label="Email"
        rules={[{ required: true, type: 'email', message: 'Введите корректный email' }]}
      >
        <Input placeholder="example@mail.com" />
      </Form.Item>
      <Form.Item
        name="password"
        label="Пароль"
        rules={[{ required: true, min: 6, message: 'Минимум 6 символов' }]}
      >
        <Input.Password placeholder="••••••••" />
      </Form.Item>
      {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} />}
      <Button type="primary" htmlType="submit" loading={loading} block style={submitButtonStyle}>
        Войти
      </Button>
    </Form>
  );

  const registerForm = (
    <Form layout="vertical" onFinish={onRegister} size="large">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Form.Item name="firstName" label="Имя" rules={[{ required: true, message: 'Обязательно' }]}>
          <Input placeholder="Иван" />
        </Form.Item>
        <Form.Item name="lastName" label="Фамилия" rules={[{ required: true, message: 'Обязательно' }]}>
          <Input placeholder="Иванов" />
        </Form.Item>
      </div>
      <Form.Item
        name="email"
        label="Email"
        rules={[{ required: true, type: 'email', message: 'Введите корректный email' }]}
      >
        <Input placeholder="example@mail.com" />
      </Form.Item>
      <Form.Item
        name="password"
        label="Пароль"
        rules={[{ required: true, min: 6, message: 'Минимум 6 символов' }]}
      >
        <Input.Password placeholder="••••••••" />
      </Form.Item>
      {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 16 }} />}
      <Button type="primary" htmlType="submit" loading={loading} block style={submitButtonStyle}>
        Создать аккаунт
      </Button>
    </Form>
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: 16,
      }}
    >
      <Card
        style={{
          width: '100%',
          maxWidth: 440,
          borderRadius: 20,
          border: 'none',
          boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
        }}
        styles={{ body: { padding: 40 } }}
      >
        {/* Логотип */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              margin: '0 auto 16px',
              boxShadow: '0 8px 20px rgba(102,126,234,0.3)',
            }}
          />
          <Title level={3} style={{ margin: 0 }}>
            Profile App
          </Title>
          <Text type="secondary">Войдите, чтобы продолжить</Text>
        </div>

        <Tabs
          centered
          size="large"
          items={[
            { key: 'login', label: 'Вход', children: loginForm },
            { key: 'register', label: 'Регистрация', children: registerForm },
          ]}
        />
      </Card>
    </div>
  );
}
