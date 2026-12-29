# 由 Wedderburn 结构与中心计算
`imp.central-simple-wedderburn` · 推出 · strong 边 · 根 `../`

`thm.wedderburn-simple` 单代数的 Wedderburn 结构定理 + `def.central-simple-algebra` 中心单代数 + `def.opposite-ring` 反环 + `def.ring-center` 环的中心 → `cor.central-simple-wedderburn` 中心单代数的矩阵形式

设矩阵 $X$ 居中。与每个 $E_{ii}$ 交换迫使第 $i$ 行和第 $i$ 列的非对角项为零；再与 $E_{ij}$ 交换，得到 $X_{ii}=X_{jj}$。因此 $X=zI$。它与所有 $dI$（$d\in\Delta$）交换意味着 $z\in Z(\Delta)$，反过来这样的矩阵确实居中。因同构保持 $F$ 的作用，$Z(A)=F1_A$ 给出 $Z(\Delta)=F$。

若 $F$ 代数闭，结构定理的最后一项直接给出 $\Delta=F$。

> 结论：域 $F$ 上的中心单代数 $A$ 同构于 $M_n(\Delta)$，其中 $\Delta$ 是有限维除法代数且 $Z(\Delta)=F$。当 $F$ 代数闭时，$\Delta=F$。
