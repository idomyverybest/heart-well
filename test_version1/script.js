// script.js
console.log("树洞已启动 🌌");

const micBtn = document.getElementById('micBtn');
const statusEl = document.getElementById('status');
const lightTrails = document.getElementById('lightTrails');

let isRecording = false;

// 模拟语音输入（实际可用 Web Speech API）
micBtn.addEventListener('click', () => {
  if (isRecording) return;

  isRecording = true;
  micBtn.classList.add('recording');
  statusEl.textContent = "正在倾听…";

  // 模拟 3 秒后“收到”一句话
  setTimeout(() => {
    const messages = [
      "今天有点累，但还好有你在听。",
      "其实我一直在假装坚强。",
      "希望明天会好一点。",
      "谢谢你愿意听我说这些。",
      "有些话，只能对井说。"
    ];
    const msg = messages[Math.floor(Math.random() * messages.length)];

    createLightTrail(msg);

    micBtn.classList.remove('recording');
    statusEl.textContent = "话语已化作光痕 ✨";
    isRecording = false;

    // 3秒后恢复提示
    setTimeout(() => {
      statusEl.textContent = "点击麦克风，轻声诉说…";
    }, 3000);
  }, 3000);
});

function createLightTrail(text) {
  const trail = document.createElement('div');
  trail.className = 'light-trail';
  trail.textContent = `"${text}"`;
  trail.style.left = `${20 + Math.random() * 60}%`; // 随机偏移
  trail.style.animationDuration = `${4 + Math.random() * 3}s`;
  lightTrails.appendChild(trail);

  // 自动清理，避免内存堆积
  setTimeout(() => {
    trail.remove();
  }, 7000);
}