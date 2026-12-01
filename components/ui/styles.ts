/** Kiểu nút dùng chung — chỉ dùng token màu (R3). */
const btnBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-olive-deep'

export const btn = {
  primary: `${btnBase} bg-olive-deep text-white shadow-[0_10px_24px_-12px_rgb(95_107_71/0.7)] hover:bg-olive-ink`,
  outline: `${btnBase} border border-brown text-espresso hover:border-espresso hover:bg-espresso hover:text-ivory`,
  ghostLight: `${btnBase} border border-ivory/40 text-ivory hover:bg-ivory hover:text-espresso`,
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-7 text-[0.9375rem] lg:h-14 lg:px-8 lg:text-base',
}

/** Thẻ: bo 16px, viền 1px beige (REQUIREMENTS 15.1) */
export const card = 'rounded-2xl border border-beige bg-ivory'

/** Gap lưới: 16–20px mobile, 28–32px desktop */
export const gridGap = 'gap-4 sm:gap-5 lg:gap-7 xl:gap-8'
