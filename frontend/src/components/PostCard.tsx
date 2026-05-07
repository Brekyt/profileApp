import { Button, Card, Image, Popconfirm, Space, Typography } from 'antd';
import { ClockCircleOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { deletePost } from '../store/postsSlice';
import { useAppDispatch } from '../store';
import type { Post } from '../store/postsSlice';
import PostFormModal from './PostFormModal';

const { Text, Paragraph } = Typography;

interface Props {
  post: Post;
}

export default function PostCard({ post }: Props) {
  const dispatch = useAppDispatch();
  const [editOpen, setEditOpen] = useState(false);

  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      <Card
        style={{
          marginBottom: 16,
          borderRadius: 16,
          border: 'none',
          boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
        }}
        styles={{ body: { padding: 20 } }}
      >
        {/* Шапка карточки: дата и действия */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Text type="secondary" style={{ fontSize: 13 }}>
            <ClockCircleOutlined style={{ marginRight: 6 }} />
            {formatDate(post.createdAt)}
          </Text>
          <Space size={4}>
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => setEditOpen(true)}
              size="small"
            />
            <Popconfirm
              title="Удалить пост?"
              description="Это действие нельзя отменить"
              okText="Удалить"
              cancelText="Отмена"
              okButtonProps={{ danger: true }}
              onConfirm={() => dispatch(deletePost(post.id))}
            >
              <Button type="text" icon={<DeleteOutlined />} danger size="small" />
            </Popconfirm>
          </Space>
        </div>

        {/* Текст */}
        <Paragraph style={{ fontSize: 15, marginBottom: post.images.length ? 16 : 0 }}>
          {post.text}
        </Paragraph>

        {/* Картинки */}
        {post.images.length > 0 && (
          <Image.PreviewGroup>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${Math.min(post.images.length, 3)}, 1fr)`,
                gap: 8,
              }}
            >
              {post.images.map((img) => (
                <Image
                  key={img.id}
                  src={`http://localhost:3001${img.url}`}
                  style={{
                    width: '100%',
                    height: 180,
                    objectFit: 'cover',
                    borderRadius: 8,
                  }}
                />
              ))}
            </div>
          </Image.PreviewGroup>
        )}
      </Card>

      <PostFormModal post={post} open={editOpen} onClose={() => setEditOpen(false)} />
    </>
  );
}
