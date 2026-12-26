import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

class HapticsService {
  enabled = true;

  private canUse(): boolean {
    return this.enabled && Capacitor.isNativePlatform();
  }

  async light(): Promise<void> {
    if (!this.canUse()) {
      if (this.enabled && navigator.vibrate) navigator.vibrate(10);
      return;
    }
    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch {
      // ignore
    }
  }

  async medium(): Promise<void> {
    if (!this.canUse()) {
      if (this.enabled && navigator.vibrate) navigator.vibrate(20);
      return;
    }
    try {
      await Haptics.impact({ style: ImpactStyle.Medium });
    } catch {
      // ignore
    }
  }

  async heavy(): Promise<void> {
    if (!this.canUse()) {
      if (this.enabled && navigator.vibrate) navigator.vibrate(35);
      return;
    }
    try {
      await Haptics.impact({ style: ImpactStyle.Heavy });
    } catch {
      // ignore
    }
  }

  async success(): Promise<void> {
    if (!this.canUse()) {
      if (this.enabled && navigator.vibrate) navigator.vibrate([15, 40, 25]);
      return;
    }
    try {
      await Haptics.notification({ type: NotificationType.Success });
    } catch {
      // ignore
    }
  }

  async error(): Promise<void> {
    if (!this.canUse()) {
      if (this.enabled && navigator.vibrate) navigator.vibrate([30, 30, 30]);
      return;
    }
    try {
      await Haptics.notification({ type: NotificationType.Error });
    } catch {
      // ignore
    }
  }
}

export const haptics = new HapticsService();
