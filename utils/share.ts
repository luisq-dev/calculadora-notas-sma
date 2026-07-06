import { Share } from 'react-native';

export async function shareText(text: string, title: string = 'SMA 5.0'): Promise<{ ok: boolean; copied?: boolean }> {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return { ok: true, copied: true };
    } catch {
      return { ok: false };
    }
  }
  try {
    await Share.share({ message: text, title });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
