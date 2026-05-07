import { Button, Form, Input, Modal, Upload } from 'antd';
import { InboxOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { createPost, updatePost } from '../store/postsSlice';
import type { Post } from '../store/postsSlice';
import { useAppDispatch, useAppSelector } from '../store';

const { Dragger } = Upload;

interface Props {
  open: boolean;
  onClose: () => void;
  post?: Post; // если передан — режим редактирования
}

export default function PostFormModal({ open, onClose, post }: Props) {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((s) => s.posts);
  const [form] = Form.useForm();
  const [files, setFiles] = useState<File[]>([]);
  const isEdit = !!post;

  const handleClose = () => {
    form.resetFields();
    setFiles([]);
    onClose();
  };

  const onFinish = async (values: { text: string }) => {
    let res;
    if (isEdit) {
      res = await dispatch(updatePost({ id: post.id, text: values.text }));
    } else {
      res = await dispatch(createPost({ text: values.text, images: files }));
    }
    if (
      (isEdit ? updatePost.fulfilled : createPost.fulfilled).match(res)
    ) {
      handleClose();
    }
  };

  return (
    <Modal
      title={isEdit ? 'Редактировать пост' : 'Новый пост'}
      open={open}
      onCancel={handleClose}
      footer={null}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ text: post?.text }}
        onFinish={onFinish}
      >
        <Form.Item name="text" label="Текст" rules={[{ required: true, message: 'Введите текст' }]}>
          <Input.TextArea rows={4} />
        </Form.Item>

        {/* Картинки только при создании */}
        {!isEdit && (
          <Form.Item label="Картинки (необязательно)">
            <Dragger
              multiple
              accept="image/*"
              fileList={[]}
              beforeUpload={(file) => {
                setFiles((prev) => [...prev, file]);
                return false; // не загружать автоматически
              }}
            >
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p>Перетащи или кликни для выбора</p>
              {files.length > 0 && (
                <p style={{ color: '#1677ff' }}>Выбрано: {files.length} файл(ов)</p>
              )}
            </Dragger>
          </Form.Item>
        )}

        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          block
          size="large"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            boxShadow: '0 4px 12px rgba(102,126,234,0.3)',
          }}
        >
          {isEdit ? 'Сохранить' : 'Опубликовать'}
        </Button>
      </Form>
    </Modal>
  );
}
