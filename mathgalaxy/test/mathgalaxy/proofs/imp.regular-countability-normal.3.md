# 用可数族覆盖开集，再逐项删去另一族的前有限个闭包
`imp.regular-countability-normal` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 + `prop.t3-shrink` T₃ 的邻域收缩判据 + `def.second-countable` 第二可数空间 + `def.perfectly-normal-space` 完美正规空间 + `def.g-delta` Gδ 集与 Fσ 集 + `def.countable-choice` 可数选择公理 → `prop.regular-countability-normal` 正则空间的两种可数条件

每项只删去有限个闭集，故 $U,V$ 开。各 $\overline{V_j}$ 都避开 $A$，故 $A\subseteq U$，同理 $B\subseteq V$。若 $n\ge m$，左边第 $n$ 项已删去 $\overline{V_m}$，若 $n<m$，右边第 $m$ 项已删去 $\overline{U_n}$。故 $U\cap V=\emptyset$。正则性已包含 $T_1$，所以 $X$ 正规。对开集的表示取补，便知 $X$ 完美正规。
