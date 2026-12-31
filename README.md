# DubSync Pro · Studio Edition

Align an existing dub with the original video on Windows x64. DubSync Pro compares shared sounds across the two recordings to estimate timing and playback speed, even when the spoken languages differ. Analysis and export run locally.

[Official website](https://dubsyncpro.github.io/dubsync-pro/) · [Download for Windows x64](https://github.com/dubsyncpro/dubsync-pro/releases/download/v1.0.0/DubSync-Pro-1.0.0-Windows-x64.zip) · [Release notes](https://github.com/dubsyncpro/dubsync-pro/releases/tag/v1.0.0)

## Features

- Match shared dialogue patterns, music and effects across multiple sections of a recording.
- Detect common PAL speed differences between 25 and 23.976 or 24 fps.
- Inspect timing, speed, agreement and residual error, then fine-tune the offset in milliseconds.
- Export synchronized audio as WAV or AAC. Copy compatible video into MKV or MP4 without re-encoding the picture.
- Work offline with English, Portuguese and Spanish interfaces.

## Get started

1. Download the [v1.0.0 ZIP](https://github.com/dubsyncpro/dubsync-pro/releases/download/v1.0.0/DubSync-Pro-1.0.0-Windows-x64.zip) and extract the entire archive to a local folder.
2. Open **DubSync Pro.exe**. Select a reference video at least two minutes long and a dubbed track from the same edit.
3. Analyze the match and review the diagnostics. The free edition includes unlimited analysis and a 30-second preview after confirmation. Activate Pro for full-length export.

Different cuts, missing scenes or recordings with few shared sounds may require manual editing. Check the beginning, middle and end before delivery. DubSync Pro works with existing recordings and does not generate or translate speech.

## Verify your download

**DubSync-Pro-1.0.0-Windows-x64.zip** · 282,859,166 bytes

Run this command in PowerShell from your download folder and compare the result with the SHA-256 below.

```powershell
(Get-FileHash -Algorithm SHA256 -LiteralPath .\DubSync-Pro-1.0.0-Windows-x64.zip).Hash
```

```text
8883AF2976CB4E81A5E3D412104A41BD91046FE41F29F6822A0A6D1EF7C42317
```

## Licensing and support

This repository hosts the official product website and Windows releases. The desktop application is distributed under the [DubSync Pro EULA](assets/legal/EULA.txt). FFmpeg and FFprobe are separate programs distributed under [GNU LGPL v3 or later](assets/legal/LGPL-3.0.txt). See [third-party notices and build information](assets/legal/THIRD-PARTY-NOTICES.txt).

[Privacy](assets/legal/PRIVACY-POLICY.txt) · [Terms](assets/legal/TERMS-OF-USE.txt) · [Refunds](assets/legal/REFUND-POLICY.txt) · [Contact support](mailto:dubsyncpro.support@gmail.com)
