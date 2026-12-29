# 在各个单列模上读出矩阵块
`imp.group-algebra-wedderburn` · 推出 · strong 边 · 根 `../`

`thm.maschke` Maschke 定理 + `thm.wedderburn-artin` Wedderburn–Artin 定理 + `cor.division-algebra-algebraically-closed` 代数闭域上的有限维除代数 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `def.simple-module` 单模 → `cor.group-algebra-wedderburn` 群代数的 Wedderburn 分解

每个单模都由任一非零向量生成，因而是左正则模的商。把矩阵块按列拆开，正则模是这些列模的直和。商映射在某个列模上非零，它的核为零且像为整个单模。由群表示与群代数的对应，这就列出了全部不可约群表示。按此编号，$n_i=d_i$。选取交织同构 $T_i:F^{d_i}\to V_i$，则 $a$ 在 $V_i$ 上作用为 $T_i a_i T_i^{-1}$，其中 $a_i$ 是 $a$ 的第 $i$ 个矩阵块。故全体作用映射的乘积正是上述代数同构后接逐块换基。
