# 对群作用取平均得到幂等投影
`imp.fixed-space-dimension` · 推出 · strong 边 · 根 `../`

`cor.idempotent-diagonal` 幂等算子的对角形 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `def.group-representation` 有限群表示 + `def.group-character` 群特征标 + `def.character-inner-product` 特征标配对 + `def.invariant-functor` 不变量函子 + `def.characteristic` 域的特征 + `prop.group-average-projection` 群平均投影（Reynolds 算子） → `lem.fixed-space-dimension` 不动点维数与特征标


特征零时整数到域的自然映射单射，因而可以读出整数维数。

> 设 $G$ 为有限群，$F$ 为满足 $|G|\cdot1_F\ne0$ 的域，$(V,\rho)$ 是 $G$ 在 $F$ 上的有限维表示，记特征标为 $\chi_\rho$，不动子空间为 $V^G=\{v\in V:\rho(g)v=v\quad\forall g\in G\}$，$\mathbf 1$ 是常值函数 $g\mapsto1$。则在 $F$ 中
$$(\dim_F V^G)\cdot 1_F=\langle\chi_\rho,\mathbf 1\rangle .$$
特别地，$\operatorname{char}F=0$ 时 $\dim_F V^G=\langle\chi_\rho,\mathbf 1\rangle$。
