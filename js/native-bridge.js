/**
 * Jesuaby Ipgyeol Band - Capacitor Native Bridge (with Web Fallback)
 * Apple App Store Guideline 4.2 대응 네이티브 기능 통합 브릿지
 * - Preferences (로컬 영구 저장)
 * - Share + Filesystem (진단 리포트 카드 PNG 네이티브 공유)
 * - LocalNotifications (정시 D-Day 로컬 푸시 알림 / 웹 .ics 폴백)
 * - Haptics, StatusBar, SplashScreen, App (안드로이드 뒤로가기)
 */
(function (global) {
  "use strict";

  const Cap = global.Capacitor || null;
  const isNative = Boolean(Cap && typeof Cap.isNativePlatform === "function" && Cap.isNativePlatform());
  const platform = isNative && typeof Cap.getPlatform === "function" ? Cap.getPlatform() : "web";
  const Plugins = (Cap && Cap.Plugins) ? Cap.Plugins : {};

  async function initNativeChrome() {
    if (!isNative) return;
    try {
      if (Plugins.StatusBar) {
        await Plugins.StatusBar.setStyle({ style: "DARK" });
        if (platform === "android") {
          await Plugins.StatusBar.setBackgroundColor({ color: "#111827" });
        }
      }
    } catch (_) {}
    try {
      if (Plugins.App) {
        Plugins.App.addListener("backButton", ({ canGoBack }) => {
          const openModal = document.querySelector(".jb-modal:not(.hidden)");
          if (openModal) {
            openModal.classList.add("hidden");
            return;
          }
          if (window.scrollY > 120) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          if (canGoBack) {
            window.history.back();
          } else {
            Plugins.App.exitApp();
          }
        });
      }
    } catch (_) {}
  }

  async function hideSplash() {
    if (!isNative || !Plugins.SplashScreen) return;
    try {
      await Plugins.SplashScreen.hide({ fadeOutDuration: 260 });
    } catch (_) {}
  }

  async function hapticLight() {
    try {
      if (isNative && Plugins.Haptics) {
        await Plugins.Haptics.impact({ style: "LIGHT" });
        return;
      }
      if (navigator.vibrate) navigator.vibrate(10);
    } catch (_) {}
  }

  async function hapticSuccess() {
    try {
      if (isNative && Plugins.Haptics) {
        await Plugins.Haptics.notification({ type: "SUCCESS" });
        return;
      }
      if (navigator.vibrate) navigator.vibrate([12, 24, 12]);
    } catch (_) {}
  }

  async function storageGet(key) {
    try {
      if (isNative && Plugins.Preferences) {
        const res = await Plugins.Preferences.get({ key });
        return res && res.value ? res.value : null;
      }
    } catch (_) {}
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  async function storageSet(key, value) {
    const str = typeof value === "string" ? value : JSON.stringify(value);
    try {
      if (isNative && Plugins.Preferences) {
        await Plugins.Preferences.set({ key, value: str });
      }
    } catch (_) {}
    try {
      localStorage.setItem(key, str);
    } catch (_) {}
  }

  async function shareText({ title, text, url }) {
    await hapticLight();
    if (isNative && Plugins.Share) {
      try {
        await Plugins.Share.share({ title, text, url, dialogTitle: title });
        return { ok: true, mode: "native" };
      } catch (e) {
        return { ok: false, cancelled: true, error: e };
      }
    }
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return { ok: true, mode: "web-share" };
      } catch (_) {}
    }
    return { ok: false, fallback: "clipboard" };
  }

  async function shareImageDataUrl({ dataUrl, filename, title, text }) {
    await hapticSuccess();
    const safeName = filename || "jesuaby-report-card.png";
    const base64Data = dataUrl.split(",")[1];

    // 1) Capacitor Native: Cache write + Native Share Sheet
    if (isNative && Plugins.Filesystem && Plugins.Share) {
      try {
        const saved = await Plugins.Filesystem.writeFile({
          path: safeName,
          data: base64Data,
          directory: "CACHE",
        });
        await Plugins.Share.share({
          title: title || "입결밴드 진단 카드",
          text: text || "재수아비 입결밴드 (https://www.jesuaby.com)",
          files: [saved.uri],
          dialogTitle: title || "진단 카드 공유",
        });
        return { ok: true, mode: "native-share" };
      } catch (err) {
        return { ok: false, error: err };
      }
    }

    // 2) Mobile Web Share Level 2 (File share)
    try {
      const resp = await fetch(dataUrl);
      const blob = await resp.blob();
      const file = new File([blob], safeName, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ title, text, files: [file] });
        return { ok: true, mode: "web-file-share" };
      }
    } catch (_) {}

    // 3) Desktop / Fallback PNG Download
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = safeName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return { ok: true, mode: "download" };
  }

  async function scheduleReminder({ id, title, body, atDate }) {
    await hapticSuccess();
    const target = atDate instanceof Date ? atDate : new Date(atDate);
    if (isNaN(target.getTime())) {
      return { ok: false, mode: "invalid-date" };
    }

    if (isNative && Plugins.LocalNotifications) {
      try {
        const perm = await Plugins.LocalNotifications.requestPermissions();
        if (perm && perm.display !== "granted") {
          return { ok: false, mode: "permission-denied" };
        }
        const fireAt = target.getTime() > Date.now() ? target : new Date(Date.now() + 5000);
        await Plugins.LocalNotifications.schedule({
          notifications: [
            {
              id: Number(id) || Math.floor(Math.random() * 900000) + 1000,
              title: title || "입결밴드 D-Day 알림",
              body: body || "재수아비 입결밴드에서 정시 일정을 확인하세요.",
              schedule: { at: fireAt },
              extra: { url: "https://www.jesuaby.com" },
            },
          ],
        });
        return { ok: true, mode: "native-notification" };
      } catch (err) {
        return { ok: false, mode: "native-error", error: err };
      }
    }

    // Web Fallback: Generate .ics calendar event file
    const pad = (n) => String(n).padStart(2, "0");
    const fmtUtc = (d) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
    const endDate = new Date(target.getTime() + 60 * 60 * 1000);
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Jesuaby//IpgyeolBand//KO",
      "BEGIN:VEVENT",
      `UID:jesuaby-${id || Date.now()}@jesuaby.com`,
      `DTSTAMP:${fmtUtc(new Date())}`,
      `DTSTART:${fmtUtc(target)}`,
      `DTEND:${fmtUtc(endDate)}`,
      `SUMMARY:${(title || "입결밴드 입시 일정").replace(/\n/g, " ")}`,
      `DESCRIPTION:${(body || "재수아비 입결밴드 https://www.jesuaby.com").replace(/\n/g, "\\n")}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jesuaby-dday-${id || Date.now()}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return { ok: true, mode: "ics-download" };
  }

  async function cancelReminder(id) {
    if (isNative && Plugins.LocalNotifications) {
      try {
        await Plugins.LocalNotifications.cancel({ notifications: [{ id: Number(id) }] });
      } catch (_) {}
    }
  }

  global.JesuabyNative = {
    isNative,
    platform,
    initNativeChrome,
    hideSplash,
    hapticLight,
    hapticSuccess,
    storageGet,
    storageSet,
    shareText,
    shareImageDataUrl,
    scheduleReminder,
    cancelReminder,
  };
})(window);
