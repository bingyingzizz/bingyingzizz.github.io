# 逐截面取函子性消解，再作层化
`imp.breen-deligne` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne-groups` 阿贝尔群的 Breen–Deligne 消解 + `thm.giraud` Giraud 定理 + `prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `prop.abelian-sheafification-exact` 阿贝尔层化的正合性 + `def.resolution` 消解 → `thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解

由 `thm.giraud` 选取表示该 Grothendieck 拓扑斯的小景。对每个对象 $U$ 的截面群 $M(U)$ 采用外部输入 `thm.breen-deligne-groups` 的函子性消解；其微分、增广对限制映射自然，故得到逐对象正合的阿贝尔预层增广复形。由 `prop.abelian-sheafification-exact`，逐项取阿贝尔层化后仍正合，末项 $M$ 已是层而保持不变。

> 续见 proofs/imp.breen-deligne.2.md
