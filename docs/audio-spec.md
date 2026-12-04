# Đặc tả Âm báo 4 Mức Cảnh báo (DES-03 & DES-09)

- **Tệp âm thanh tĩnh (PWA Offline / Fallback):**
  - Mức 1 (Khẩn cấp): `/public/audio/alert-level-1.wav`
  - Mức 2 (Cao): `/public/audio/alert-level-2.wav`
  - Mức 3 (Trung bình): `/public/audio/alert-level-3.wav`
  - Mức 4 (Thấp): `/public/audio/alert-level-4.wav`
- **Tổng hợp Web Audio API (`/src/utils/format.ts` -> `playAlertTone`):**
  - **Mức 1 (Khẩn cấp):** Sóng `sawtooth`, 880Hz → 660Hz → 880Hz, chu kỳ lặp mỗi `1400ms` (`loop = true`) cho đến khi bấm Tiếp nhận (`ALT-04`) tại `SCR-03`, `SCR-04` hoặc `SCR-05`.
  - **Mức 2 (Cao):** Sóng `triangle`, chuông kép 740Hz → 587Hz, phát đơn (`loop = false`).
  - **Mức 3 (Trung bình):** Sóng `sine`, 587Hz, phát đơn.
  - **Mức 4 (Thấp):** Sóng `sine`, 440Hz, phát nhẹ đơn âm.
- **Quy trình cấp quyền đầu ca:** Thực hiện tại `SCR-06` (`Nhận ca và kiểm tra sẵn sàng`) kết hợp kiểm thử tại `SCR-37`.
