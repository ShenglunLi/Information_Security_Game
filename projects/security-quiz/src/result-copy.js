// 成果字卡依語意分行，行尾只保留驚嘆號；不處理網址與使用者暱稱。
export function resultLines(text) {
  return (text.match(/[^，。；！？,;!?\n]+[！!]?/gu) || [])
    .map(line => line.trim())
    .filter(Boolean);
}
