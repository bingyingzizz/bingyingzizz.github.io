# 在各个单列模上读出矩阵块
`imp.group-algebra-wedderburn` · 推出 · strong 边 · 根 `../`

`thm.maschke` Maschke 定理 + `thm.wedderburn-artin` Wedderburn–Artin 定理 + `cor.division-algebra-algebraically-closed` 代数闭域上的有限维除代数 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `def.simple-module` 单模 → `cor.group-algebra-wedderburn` 群代数的 Wedderburn 分解

因为群阶在 $F$ 中可逆，由 Maschke 定理，$F[G]$ 半单。由 Wedderburn–Artin 定理，$F[G]\cong\prod_i M_{d_i}(D_i)$。各 $D_i$ 有限维，由代数闭域上的有限维除代数判据得到 $D_i=F$。

第 $i$ 个矩阵块作用于列向量 $F^{d_i}$，其余块作用为零。任给非零向量 $v$，取一个非零坐标 $v_j$。让矩阵的第 $j$ 列为 $w/v_j$、其余列为零，便把 $v$ 送到任意指定的 $w$。故列模是单模。第 $i$ 块的单位矩阵在这个列模上作用为恒等，在其他列模上作用为零，所以各列模两两不同构。

> 续见 proofs/imp.group-algebra-wedderburn.2.md
