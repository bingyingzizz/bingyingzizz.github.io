# 把整数模的不变因子分解限制到有限群
`imp.finite-abelian-cyclic-factors` · 推出 · strong 边 · 根 `../`

`prop.zmod-is-ab` Z-模就是阿贝尔群 + `thm.int-division` 整数的带余除法 + `thm.pid-fg-module-structure` PID 上有限生成模的结构 + `prop.nat-well-order` 自然数的良序性 + `thm.int-ring` ℤ 是交换整环 → `prop.finite-abelian-cyclic-factors` 有限阿贝尔群的循环分解

由 `prop.zmod-is-ab`，$A$ 是整数模，取全体元素作生成元即知它有限生成。整数环是整环。每个非零理想都含正整数，因为可对非零元素取相反数。由自然数的良序性，取其中最小的正整数 $m$，按 `thm.int-division` 将理想中任意元素除以 $m$，余数仍属该理想，只能为零。故此理想由 $m$ 生成，零理想由 $0$ 生成。

> 续见 proofs/imp.finite-abelian-cyclic-factors.2.md
