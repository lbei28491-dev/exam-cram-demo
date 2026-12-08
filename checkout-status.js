import { API_ORIGIN } from "./api-config.js";

const status = document.querySelector("#checkout-status");
const messages = {
  production: "支付服务已连接。",
  sandbox: "支付服务已连接，当前为沙箱测试。",
  disabled: "支付服务已连接，收款尚未启用。",
};

try {
  const response = await fetch(new URL("/api/orders/mode", API_ORIGIN), {
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Checkout is unavailable");
  status.textContent = messages[await response.json()] ?? "支付服务暂未开放。";
} catch {
  status.textContent = "支付服务暂未连通，请稍后刷新。";
}
