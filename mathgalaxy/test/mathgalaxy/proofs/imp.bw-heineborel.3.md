# Bolzano–Weierstrass + 紧的三个等价刻画 $\implies$ Heine–Borel
`imp.bw-heineborel` · 推出 · strong 边 · 根 `../`

`thm.bolzano-weierstrass` Bolzano–Weierstrass 定理 + `thm.metric-compact-equiv` 紧的三个等价刻画 + `prop.compact-subset-closed` 紧子集是闭的 + `def.compact` 紧 → `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ）

$k_0$ 是所取的最大半径。故 $K$ 有界。∎

> 有界列具有收敛子列用到了欧氏空间的有限维性。完备性本身不够，例如无限维 Hilbert 空间中的正交单位向量序列。

有界性直接由开覆盖得到，无须为每个半径选择球外的一点。从列紧推出紧则使用 `thm.metric-compact-equiv`，其中使用可数选择。
