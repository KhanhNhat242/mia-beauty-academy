'use client'

import { useCallback, useState } from 'react'
import { Alert, Button, Form, Input, Radio, Select } from 'antd'
import { submitEnroll } from '@/app/actions/forms'
import { courseOptions, languageOptions, levelOptions } from '@/lib/site-config'
import { messages, NOTE_MAX, STUDY_TIME_MAX } from '@/lib/validation'
import { formNote, rules, SuccessPanel, usePrefill } from './formShared'

type Values = {
  name: string
  phone: string
  course: string
  level: string
  language?: string
  studyTime?: string
  note?: string
}

export default function EnrollForm({ successMessage }: { successMessage: string }) {
  const [form] = Form.useForm<Values>()
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const apply = useCallback((v: string) => form.setFieldValue('course', v), [form])
  const flash = usePrefill('enroll', apply)

  async function onFinish(values: Values) {
    setLoading(true)
    setError('')
    try {
      const res = await submitEnroll(values)
      if (res.ok) {
        setDone(true)
        form.resetFields()
      } else {
        form.setFields(Object.entries(res.errors).map(([name, err]) => ({ name: name as keyof Values, errors: [err ?? ''] })))
      }
    } catch {
      setError('Chưa gửi được đăng ký. Vui lòng thử lại hoặc gọi hotline/Zalo.')
    } finally {
      setLoading(false)
    }
  }

  if (done) return <SuccessPanel message={successMessage} onReset={() => setDone(false)} />

  return (
    <Form<Values>
      form={form}
      layout="vertical"
      onFinish={onFinish}
      scrollToFirstError={{ block: 'center' }}
      disabled={loading}
      initialValues={{ language: languageOptions[0] }}
    >
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item label="Họ và tên" name="name" rules={rules.name}>
          <Input autoComplete="name" placeholder="Nguyễn Thị Mai" maxLength={60} />
        </Form.Item>
        <Form.Item label="Số điện thoại / Zalo" name="phone" rules={rules.phone} validateTrigger="onBlur" hasFeedback>
          <Input autoComplete="tel" inputMode="tel" placeholder="0362 625 106" maxLength={16} />
        </Form.Item>
      </div>

      <Form.Item
        label="Khóa học quan tâm"
        name="course"
        rules={[{ required: true, message: messages.courseRequired }]}
        className={`rounded-xl transition-shadow duration-500 ${flash ? 'shadow-[0_0_0_6px_rgb(201_207_180/0.7)]' : ''}`}
      >
        <Select placeholder="Chọn khóa học" options={courseOptions.map((c) => ({ value: c, label: c }))} />
      </Form.Item>

      <Form.Item label="Trình độ hiện tại" name="level" rules={[{ required: true, message: messages.levelRequired }]}>
        {/* Radio tròn để nhãn dài không tràn trên mobile */}
        <Radio.Group
          className="flex flex-col gap-2.5 sm:flex-row sm:gap-8"
          options={levelOptions.map((l) => ({ value: l, label: l === levelOptions[1] ? 'Đã có nghề, muốn nâng cao' : l }))}
        />
      </Form.Item>

      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item label="Ngôn ngữ học" name="language">
          <Radio.Group optionType="button" buttonStyle="solid" block options={languageOptions.map((l) => ({ value: l, label: l }))} />
        </Form.Item>
        <Form.Item label="Thời gian có thể học" name="studyTime" rules={[{ max: STUDY_TIME_MAX, message: messages.generic }]}>
          <Input placeholder="VD: Tối các ngày trong tuần" maxLength={STUDY_TIME_MAX} />
        </Form.Item>
      </div>

      <Form.Item label="Ghi chú" name="note" rules={[{ max: NOTE_MAX, message: messages.noteMax }]}>
        <Input.TextArea rows={3} maxLength={NOTE_MAX} showCount placeholder="Kinh nghiệm hiện có, mong muốn sau khóa học..." />
      </Form.Item>

      {error && <Alert type="error" title={error} showIcon className="mb-5" />}

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] leading-relaxed text-espresso/75">{formNote}</p>
        <Button htmlType="submit" size="large" shape="round" loading={loading} className="h-13 border-olive-deep px-8 font-medium text-olive-deep hover:bg-olive-deep hover:text-white">
          Đăng ký tư vấn
        </Button>
      </div>
    </Form>
  )
}
