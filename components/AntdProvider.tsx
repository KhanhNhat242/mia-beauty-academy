'use client'

import { ConfigProvider } from 'antd'
import viVN from 'antd/locale/vi_VN'
import 'dayjs/locale/vi'
import type { ReactNode } from 'react'

/** Theme antd đồng bộ token màu (R3). */
export default function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#5F6B47',
          colorLink: '#7A5C48',
          colorText: '#3E3027',
          colorTextPlaceholder: 'rgba(62, 48, 39, 0.45)',
          colorBorder: '#7A5C48',
          colorSuccess: '#5F6B47',
          colorBgContainer: '#FFFDF9',
          colorError: '#A2462F',
          borderRadius: 12,
          controlHeight: 48,
          fontFamily: 'var(--font-be-vietnam), ui-sans-serif, system-ui, sans-serif',
          fontSize: 15,
        },
        components: {
          Form: { labelColor: '#3E3027', itemMarginBottom: 20, verticalLabelPadding: '0 0 6px' },
          Select: { optionSelectedBg: '#EEEFE3' },
          Button: { primaryShadow: 'none', defaultShadow: 'none' },
          Radio: { buttonSolidCheckedBg: '#5F6B47', buttonSolidCheckedHoverBg: '#4E5839' },
          DatePicker: { cellActiveWithRangeBg: '#EEEFE3' },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
