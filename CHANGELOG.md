# CHANGELOG｜拉伸换边计时器（020-ing-拉伸换边app）

> 只记「改了什么 / 为什么 / 怎么验」。架构与构建事实见 `docs/architecture-facts.md`，未决风险见 `docs/risks.md`，现势见 `docs/handoff/HANDOFF.md`。

## 2026-11-10｜HANDOFF 拆分（42,683 B / 287 行 → 6.1 KB / 69 行）

- **改了什么**：按 HANDOFF ≤100 行 / ≤8KB 上限，把 42,683 B 的 HANDOFF 拆成「常驻指针＋现势」，正文迁出四处新文件：
  - `docs/architecture-facts.md`：技术栈、目录、构建/启动/测试命令、版本与签名、i18n 三层、音频策略、启动画面参数、入库边界、验证门禁
  - `docs/risks.md`：R1–R12 未决风险与待验证项
  - `docs/agent-notes.md`：踩坑与审查交付约定（原拟放根 `agent.md`，因 `/agent.md` 被 ORCA 治理块 `.gitignore` 忽略、不入库，改放受跟踪位置）
  - `docs/history/版本交付与验收流水-2026-09至10.md`、`docs/history/治理与复检记录-2026-09至11.md`：按版本/按任务的交付验收流水与治理复检全过程
- **备份**：拆分前原文留档 `docs/handoff/HANDOFF.md.旧版-2026-11-10`（42,683 B，按 `*.旧版-*` 不入库，仅本机备查）。
- **为什么**：HANDOFF 长期当档案馆用，超上限近 5 倍，接手人恢复成本高，且文中压着两条过期版本号（曾写「最新 APK 1.7.0」）与一条 `chain_status=CLOSED`（不在账本枚举内）。
- **怎么验**：`wc -c docs/handoff/HANDOFF.md` = 6,088 B、`wc -l` = 69；§0 指针表 10 个目标逐个存在；原文 67 个硬事实 token（SHA-256、字节数、设备 serial、IP:端口、版本号）回查新语料，仅 `CLOSED` 缺失——该处已按账本枚举更正为 `DELIVERED`／`OPEN`；`node scripts/model/check-ledger.mjs docs/model` = exit 0（`LEDGER-OK (含 WARN)`，WARN 为既有 #8）。
- **未保留的 3 条**：自指预算提示 1 条、过期版本口径 2 条，逐条理由见 `docs/history/治理与复检记录-2026-09至11.md` §七。
