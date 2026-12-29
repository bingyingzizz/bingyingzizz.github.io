# 将可数张成写成无处稠密闭集的并
`imp.banach-hamel-uncountable` · 推出 · strong 边 · 根 `../`

`def.vs` 代数基 + `def.linear-span` 线性张成 + `def.banach-space` Banach 空间 + `thm.baire` Baire 纲定理 + `prop.finite-dimensional-subspace-closed` 有限维子空间的闭性 → `prop.banach-hamel-uncountable` 无限维 Banach 空间的代数基不可数

若基能列为 $e_1,e_2,\ldots$，令 $F_n$ 为前 $n$ 项的张成空间。由 `prop.finite-dimensional-subspace-closed`，每个 $F_n$ 都闭。它是真子空间，若含开球，平移后含原点的开球，再缩放便得整个 $E$，矛盾。故各 $F_n$ 无处稠密。代数基只作有限和，故 $E=\bigcup_n F_n$，违反完备度量空间的 Baire 纲定理。
