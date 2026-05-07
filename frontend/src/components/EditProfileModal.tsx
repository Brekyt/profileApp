import { Button, DatePicker, Form, Input, Modal } from 'antd';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import { updateProfile } from '../store/profileSlice';
import { useAppDispatch, useAppSelector } from '../store';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function EditProfileModal({ open, onClose }: Props) {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((s) => s.profile);
  const [form] = Form.useForm();

  useEffect(() => {
    if (open && data) {
      form.setFieldsValue({
        firstName: data.firstName,
        lastName: data.lastName,
        birthDate: data.birthDate ? dayjs(data.birthDate) : null,
        about: data.about,
        phone: data.phone,
      });
    }
  }, [open, data, form]);

  const onFinish = async (values: {
    firstName: string;
    lastName: string;
    birthDate: dayjs.Dayjs | null;
    about?: string;
    phone?: string;
  }) => {
    const res = await dispatch(
      updateProfile({
        firstName: values.firstName,
        lastName: values.lastName,
        birthDate: values.birthDate ? values.birthDate.format('YYYY-MM-DD') : undefined,
        about: values.about,
        phone: values.phone,
      }),
    );
    if (updateProfile.fulfilled.match(res)) onClose();
  };

  return (
    <Modal title="Редактировать профиль" open={open} onCancel={onClose} footer={null}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="firstName" label="Имя" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="lastName" label="Фамилия" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="birthDate" label="Дата рождения">
          <DatePicker style={{ width: '100%' }} format="DD.MM.YYYY" />
        </Form.Item>
        <Form.Item name="about" label="О себе">
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item name="phone" label="Телефон">
          <Input />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={loading} block>
          Сохранить
        </Button>
      </Form>
    </Modal>
  );
}
