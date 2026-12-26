# Go! Dice! — iOS 3D Remake (Three.js + Capacitor)

從 2018 年 Unity 原版《Go! Dice!》還原並全面重製的 iOS 觸控 3D 冒險解謎＋回合制骰子戰鬥遊戲。

## 主要特色與優化
- **原汁原味 3 大關卡重製**：
  1. **第 1 關 · 浮空翠綠島**：中央浮島、左右石橋、浮空擺渡與 3 隻守衛。
  2. **第 2 關 · 珊瑚星海回廊**：十字中央廣場與四方向定時擺渡、節奏尖刺陷阱與 4 隻守衛。
  3. **第 3 關 · 雲端聖殿與魔王城**：下層聖殿、垂直光梯（Elevator）直達上層王座與 **40 HP 紅龍骰王 BOSS**。
- **90° 真實骰面物理與策略先手**：每一步翻滾都精準對應 6 面標準骰子（對面相加為 7），方向盤即時預測四方向翻滾後的頂面點數；頂面為 **6** 時撞擊敵人將觸發 **先手暴擊（+9 傷害）**！
- **iOS 專屬優化**：
  - 單指滑動翻滾（依視角自動對齊方向）＋雙指拖曳旋轉與縮放視角＋可切換的觸控方向盤。
  - 完整 `env(safe-area-inset-*)` 瀏海與動態島適配。
  - 整合 `@capacitor/haptics` iOS 觸覺震動回饋與 `@capacitor/status-bar`。
  - 原版 `n99.ogg` / `n104.ogg` 配樂已轉檔為 iOS 原生支援的 MP3（`bgm_menu.mp3` / `bgm_game.mp3`）。
- **實戰背包道具**：開啟寶箱獲得「回復藥水」、「幸運六面（必出 6 暴擊）」與「鐵壁護盾（2 回合免傷）」。

## 本機開發預覽

```bash
cd mobile
npm install
npm run dev
```

開啟 `http://localhost:5173`（支援手機觸控或鍵盤 `WASD` / 方向鍵、右鍵旋轉視角、滾輪縮放、`Space` 擲骰）。

## 打包至 iPhone / iOS App Store（需 macOS + Xcode）

在 Mac 上執行以下指令即可開啟 Xcode 專案並部署到 iPhone 實機或上傳 TestFlight / App Store：

```bash
cd mobile
npm install
npm run ios:sync
cd ios/App && pod install && cd ../..
npm run ios:open
```

在 Xcode 中：
1. 選擇 `App` Target → **Signing & Capabilities** → 選取你的 Apple Developer Team。
2. 連接 iPhone 實機（或選取 iOS Simulator），按下 **Run (⌘R)** 即可安裝遊玩；或透過 **Product → Archive** 上傳 TestFlight / App Store。
