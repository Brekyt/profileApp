import { Avatar, Button, Card, Tooltip, Typography, Upload } from 'antd';
import {
  CalendarOutlined,
  CameraOutlined,
  EditOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useState } from 'react';
import { uploadAvatar } from '../store/profileSlice';
import { useAppDispatch, useAppSelector } from '../store';
import EditProfileModal from './EditProfileModal';

const { Title, Text, Paragraph } = Typography;

export default function ProfileCard() {
  const dispatch = useAppDispatch();
  const { data } = useAppSelector((s) => s.profile);
  const [editOpen, setEditOpen] = useState(false);
  const [avatarHover, setAvatarHover] = useState(false);

  if (!data) return null;

  const avatarSrc = data.avatarUrl ? `http://localhost:3001${data.avatarUrl}` : undefined;
  const fullName = `${data.firstName} ${data.lastName}`;

  const handleAvatarChange = (file: File) => {
    dispatch(uploadAvatar(file));
    return false;
  };

  return (
    <>
      <Card
        styles={{ body: { padding: 0 } }}
        style={{
          borderRadius: 16,
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
          border: 'none',
        }}
      >
        {/* Градиентная обложка */}
        <div
          style={{
            height: 140,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            position: 'relative',
          }}
        >
          {/* Кнопка редактирования в правом верхнем углу */}
          <Button
            icon={<EditOutlined />}
            onClick={() => setEditOpen(true)}
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255,255,255,0.95)',
              border: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          >
            Редактировать
          </Button>
        </div>

        {/* Аватар "наезжает" на обложку */}
        <div style={{ padding: '0 32px 32px', position: 'relative' }}>
          <Tooltip title="Сменить аватар">
            <Upload
              accept="image/*"
              showUploadList={false}
              beforeUpload={handleAvatarChange}
            >
              <div
                onMouseEnter={() => setAvatarHover(true)}
                onMouseLeave={() => setAvatarHover(false)}
                style={{
                  marginTop: -60,
                  position: 'relative',
                  width: 120,
                  height: 120,
                  cursor: 'pointer',
                }}
              >
                <Avatar
                  src={avatarSrc}
                  size={120}
                  icon={<UserOutlined />}
                  style={{
                    border: '4px solid white',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                    background: '#f0f2f5',
                  }}
                />
                {/* Иконка камеры при наведении */}
                {avatarHover && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 4,
                      borderRadius: '50%',
                      background: 'rgba(0,0,0,0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: 24,
                    }}
                  >
                    <CameraOutlined />
                  </div>
                )}
              </div>
            </Upload>
          </Tooltip>

          {/* Имя */}
          <Title level={3} style={{ margin: '20px 0 4px' }}>
            {fullName}
          </Title>

          {/* Контакты */}
          <Text type="secondary" style={{ fontSize: 14, display: 'block' }}>
            <MailOutlined style={{ marginRight: 6 }} />
            {data.email}
          </Text>

          {/* Информация о пользователе с отступом сверху */}
          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {data.birthDate && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#595959' }}>
                <CalendarOutlined style={{ fontSize: 16 }} />
                <Text>{new Date(data.birthDate).toLocaleDateString('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}</Text>
              </div>
            )}

            {data.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#595959' }}>
                <PhoneOutlined style={{ fontSize: 16 }} />
                <Text>{data.phone}</Text>
              </div>
            )}

            {data.about && (
              <div
                style={{
                  marginTop: 4,
                  padding: '12px 16px',
                  background: '#fafafa',
                  borderRadius: 8,
                  borderLeft: '3px solid #667eea',
                }}
              >
                <Paragraph style={{ margin: 0, color: '#262626' }}>{data.about}</Paragraph>
              </div>
            )}

            {!data.birthDate && !data.phone && !data.about && (
              <Text type="secondary" style={{ fontSize: 13, fontStyle: 'italic' }}>
                Расскажите о себе — нажмите «Редактировать»
              </Text>
            )}
          </div>
        </div>
      </Card>

      <EditProfileModal open={editOpen} onClose={() => setEditOpen(false)} />
    </>
  );
}
