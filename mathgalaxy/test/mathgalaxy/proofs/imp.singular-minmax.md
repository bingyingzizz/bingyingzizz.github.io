# 对平方范数应用极小极大原理
`imp.singular-minmax` · 推出 · strong 边 · 根 `../`

`thm.courant-fischer` Courant–Fischer 极小极大原理 + `thm.svd` 奇异值分解 → `cor.singular-minmax` 奇异值的变分刻画

由奇异值分解，$A^{\dagger}A$ 的前 $\min(m,n)$ 个特征值是依次排列的 $\sigma_i^2$，其余全为零。把 Courant–Fischer 原理用于 $A^{\dagger}A$，其 Rayleigh 商恰为 $\|Ax\|^2/\|x\|^2$。平方根在非负实数上单调，依次对所取的最小值和最大值开方即得公式。
