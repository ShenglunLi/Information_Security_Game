function wrap(context, text, x, y, width, lineHeight) {
  let line = '';
  for (const character of text) {
    if (context.measureText(line + character).width > width && line) {
      context.fillText(line, x, y); y += lineHeight; line = character;
    } else line += character;
  }
  if (line) context.fillText(line, x, y);
  return y + lineHeight;
}

export async function createResultImage(document, result, nickname, playUrl) {
  if (!result.complete) throw Error('請先完成挑戰');
  if (document.fonts?.ready) await document.fonts.ready;
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1350;
  const context = canvas.getContext('2d');
  if (!context) throw Error('此瀏覽器無法產生成果圖');
  const gradient = context.createLinearGradient(0, 0, 1080, 1350);
  gradient.addColorStop(0, '#243e50'); gradient.addColorStop(1, '#112736');
  context.fillStyle = gradient; context.fillRect(0, 0, 1080, 1350);
  context.strokeStyle = '#ddc592'; context.lineWidth = 2; context.strokeRect(40, 40, 1000, 1270);
  context.fillStyle = '#ddc592'; context.textAlign = 'center';
  context.font = '38px "Microsoft JhengHei", sans-serif'; context.fillText('資訊安全知多少', 540, 132);
  context.font = '24px "Microsoft JhengHei", sans-serif'; context.fillText('八個職場情境 · 我的挑戰成果', 540, 186);
  context.beginPath(); context.moveTo(490, 232); context.lineTo(590, 232); context.lineTo(590, 296); context.lineTo(540, 328); context.lineTo(490, 296); context.closePath(); context.stroke();
  context.font = '56px sans-serif'; context.fillText('✓', 540, 294);
  context.fillStyle = '#f4f0e8'; context.font = '170px Georgia, serif'; context.fillText(String(result.score), 505, 500);
  context.fillStyle = '#c4d0d7'; context.font = '36px Georgia, serif'; context.fillText('/ 100', 725, 490);
  context.fillStyle = '#ddc592'; context.font = '46px "Microsoft JhengHei", sans-serif'; context.fillText(result.title, 540, 591);
  context.fillStyle = '#d6dfe1'; context.font = '29px "Microsoft JhengHei", sans-serif'; context.fillText(nickname ? `${nickname} 的資安判斷紀錄` : '這一次，我的資安判斷紀錄', 540, 654);
  context.strokeStyle = '#ddc59255'; context.beginPath(); context.moveTo(100, 705); context.lineTo(980, 705); context.moveTo(100, 858); context.lineTo(980, 858); context.stroke();
  for (const [index, [count, label]] of [[result.best, '完整處置'], [result.partial, '部分處置'], [result.risk, '有風險']].entries()) {
    const x = 245 + index * 295;
    context.fillStyle = '#f4f0e8'; context.font = '60px Georgia, serif'; context.fillText(String(count), x, 779);
    context.fillStyle = '#c4d0d7'; context.font = '25px "Microsoft JhengHei", sans-serif'; context.fillText(label, x, 828);
  }
  context.fillStyle = '#ddc592'; context.font = '24px "Microsoft JhengHei", sans-serif'; context.fillText(result.score === 100 ? '接下來，讓好習慣繼續' : '下一個值得留意的觀念', 540, 929);
  context.fillStyle = '#f4f0e8'; context.font = '36px "Microsoft JhengHei", sans-serif'; context.fillText(result.focus, 540, 992);
  context.fillStyle = '#c4d0d7'; context.font = '25px "Microsoft JhengHei", sans-serif'; context.fillText('八個情境，換你試試自己的資安判斷力。', 540, 1080);
  context.textAlign = 'left'; context.font = '23px "Microsoft JhengHei", sans-serif';
  const linkText = playUrl.length <= 120 ? `遊玩連結：${playUrl}` : `遊玩入口：${new URL(playUrl).host}（完整連結請見分享文字）`;
  wrap(context, linkText, 100, 1150, 880, 34);
  context.textAlign = 'center'; context.fillStyle = '#b4c0c8'; context.font = '20px "Microsoft JhengHei", sans-serif'; context.fillText('情境作答表現，供學習參考，非正式認證。', 540, 1275);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(Error('無法產生成果圖')), 'image/png'));
}
