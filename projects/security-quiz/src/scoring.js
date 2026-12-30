export const FULL_POINTS = 10;
export const PARTIAL_POINTS = 5;

export function assessmentFor(score) {
  if (score === 100) return {
    title: '資安小尖兵',
    evaluation: '你在這次挑戰中，完整掌握了各情境的處理原則。歡迎把這些觀念分享給工作夥伴，一起落實在日常工作中!'
  };
  if (score >= 75) return {
    title: '團隊資安守護者',
    evaluation: '你在多數情境中能做出適當判斷，再補強少數遺漏的步驟，和工作夥伴一起守護團隊資安！'
  };
  if (score >= 50) return {
    title: '資安基礎養成中',
    evaluation: '你已掌握部分資安觀念，還有一些處理細節需要補強。看看哪些步驟被忽略，再挑戰一次！'
  };
  return {
    title: '資安觀念待加強',
    evaluation: '你在幾個情境中的選擇可能帶來資安風險，建議先閱讀錯題解說，從查證、保護帳號與及早通報開始加強！'
  };
}
