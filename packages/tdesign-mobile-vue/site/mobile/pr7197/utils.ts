import { ref } from 'vue';

function stringifyValue(value: unknown) {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (value instanceof Date) return value.toISOString();
  try {
    return JSON.stringify(value);
  } catch (e) {
    return String(value);
  }
}

export function useTestLog(limit = 30) {
  const logs = ref<string[]>([]);
  const log = (...args: unknown[]) => {
    const text = args.map((item) => stringifyValue(item)).join(' ');
    const time = new Date().toLocaleTimeString();
    logs.value.push(`[${time}] ${text}`);
    if (logs.value.length > limit) {
      logs.value.splice(0, logs.value.length - limit);
    }
  };
  return { logs, log };
}