import { Button, Empty, Segmented, Spin, Typography } from 'antd';
import { LogoutOutlined, PlusOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { fetchProfile } from '../store/profileSlice';
import { fetchPosts, resetPosts } from '../store/postsSlice';
import { useAppDispatch, useAppSelector } from '../store';
import ProfileCard from '../components/ProfileCard';
import PostCard from '../components/PostCard';
import PostFormModal from '../components/PostFormModal';

const { Title, Text } = Typography;

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { data: profile } = useAppSelector((s) => s.profile);
  const { items: posts, total, loading } = useAppSelector((s) => s.posts);
  const [sort, setSort] = useState<'desc' | 'asc'>('desc');
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    dispatch(resetPosts());
    dispatch(fetchPosts({ offset: 0, sort }));
  }, [dispatch, sort]);

  const loadMore = () => {
    dispatch(fetchPosts({ offset: posts.length, sort }));
  };

  const onLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  const hasMore = posts.length < total;

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6fa' }}>
      {/* Шапка */}
      <header
        style={{
          background: 'white',
          borderBottom: '1px solid #f0f0f0',
          padding: '16px 24px',
          position: 'sticky',
          top: 0,
          zIndex: 10,
          boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            />
            <Title level={4} style={{ margin: 0 }}>
              Profile App
            </Title>
          </div>
          <Button icon={<LogoutOutlined />} onClick={onLogout}>
            Выйти
          </Button>
        </div>
      </header>

      {/* Контент */}
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 16px 48px' }}>
        {/* Блок профиля */}
        {profile ? (
          <ProfileCard />
        ) : (
          <div style={{ textAlign: 'center', padding: 48 }}>
            <Spin size="large" />
          </div>
        )}

        {/* Лента постов */}
        <div style={{ marginTop: 32 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <Title level={4} style={{ margin: 0 }}>
                Мои посты
              </Title>
              <Text type="secondary" style={{ fontSize: 13 }}>
                Всего: {total}
              </Text>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <Segmented
                options={[
                  { label: 'Новые', value: 'desc' },
                  { label: 'Старые', value: 'asc' },
                ]}
                value={sort}
                onChange={(v) => setSort(v as 'desc' | 'asc')}
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setCreateOpen(true)}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  boxShadow: '0 2px 8px rgba(102,126,234,0.3)',
                }}
              >
                Новый пост
              </Button>
            </div>
          </div>

          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          {loading && (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <Spin />
            </div>
          )}

          {!loading && hasMore && (
            <Button
              block
              size="large"
              onClick={loadMore}
              style={{ borderRadius: 12, height: 44 }}
            >
              Загрузить ещё ({total - posts.length})
            </Button>
          )}

          {!loading && posts.length === 0 && (
            <div
              style={{
                background: 'white',
                borderRadius: 16,
                padding: 48,
                boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
              }}
            >
              <Empty
                description={
                  <Text type="secondary">
                    Постов пока нет. Создай первый, нажав «Новый пост»!
                  </Text>
                }
              />
            </div>
          )}
        </div>
      </div>

      <PostFormModal open={createOpen} onClose={() => setCreateOpen(false)} />
    </div>
  );
}
