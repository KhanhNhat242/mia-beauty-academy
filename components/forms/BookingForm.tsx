'use client'

import { useCallback, useState } from 'react'
import { Alert, Button, DatePicker, Form, Input, Radio, Select } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { submitBooking } from '@/app/actions/forms'
import { bookingServices, timeSlots } from '@/lib/site-config'
import { messages, NOTE_MAX } from '@/lib/validation'
import { formNote, rules, SuccessPanel, usePrefill } from './formShared'

type Values = { name: string; phone: string; service: string; date: Dayjs; slot: string; note?: string }

export default function BookingForm({ successMessage }: { successMessage: string }) {
  const [form] = Form.useForm<Values>()
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const apply = useCallback((v: string) => form.setFieldValue('service', v), [form])
  const flash = usePrefill('booking', apply)

  async function onFinish(values: Values) {
    setLoading(true)
    setError('')
    try {
      const res = await submitBooking({ ...values, date: values.date.format('YYYY-MM-DD') })
      if (res.ok) {
        setDone(true)
        form.resetFields()
      } else {
        form.setFields(Object.entries(res.errors).map(([name, err]) => ({ name: name as keyof Values, errors: [err ?? ''] })))
      }
    } catch {
      setError('Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi hotline/Zalo.')
    } finally {
      setLoading(false)
    }
  }

  if (done) return <SuccessPanel message={successMessage} onReset={() => setDone(false)} />

  return (
    <Form<Values> form={form} layout="vertical" onFinish={onFinish} requiredMark scrollToFirstError={{ block: 'center' }} disabled={loading}>
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item label="Họ và tên" name="name" rules={rules.name}>
          <Input autoComplete="name" placeholder="Nguyễn Thị Mai" maxLength={60} />
        </Form.Item>
        <Form.Item label="Số điện thoại / Zalo" name="phone" rules={rules.phone} validateTrigger="onBlur" hasFeedback>
          <Input autoComplete="tel" inputMode="tel" placeholder="0362 625 106" maxLength={16} />
        </Form.Item>
      </div>

      <Form.Item
        label="Dịch vụ"
        name="service"
        rules={[{ required: true, message: messages.serviceRequired }]}
        className={`rounded-xl transition-shadow duration-500 ${flash ? 'shadow-[0_0_0_6px_rgb(201_207_180/0.7)]' : ''}`}
      >
        <Select placeholder="Chọn dịch vụ bạn quan tâm" options={bookingServices.map((s) => ({ value: s, label: s }))} />
      </Form.Item>

      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item label="Ngày mong muốn" name="date" rules={[{ required: true, message: messages.dateRequired }]}>
          <DatePicker
            className="w-full"
            format="DD/MM/YYYY"
            placeholder="Chọn ngày"
            inputReadOnly
            disabledDate={(d) => d.isBefore(dayjs().startOf('day'))}
          />
        </Form.Item>
        <Form.Item label="Khung giờ mong muốn" name="slot" rules={[{ required: true, message: messages.slotRequired }]}>
          <Radio.Group optionType="button" buttonStyle="solid" block options={timeSlots.map((s) => ({ value: s, label: s.replace('Buổi ', '').replace(/^./, (c) => c.toUpperCase()) }))} />
        </Form.Item>
      </div>

      <Form.Item label="Ghi chú" name="note" rules={[{ max: NOTE_MAX, message: messages.noteMax }]}>
        <Input.TextArea rows={3} maxLength={NOTE_MAX} showCount placeholder="Kiểu mi mong muốn, tình trạng mi hiện tại..." />
      </Form.Item>

      {error && <Alert type="error" title={error} showIcon className="mb-5" />}

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] leading-relaxed text-espresso/75">{formNote}</p>
        <Button type="primary" htmlType="submit" size="large" shape="round" loading={loading} className="h-13 px-8 font-medium">
          Gửi yêu cầu đặt lịch
        </Button>
      </div>
    </Form>
  )
}
