# 在单位元处求值，计算不可约表示的实际重数
`imp.regular-character-hom` · 推出 · strong 边 · 根 `../`

`thm.maschke` Maschke 定理 + `prop.group-algebra-representation` 群表示与群代数的含幺表示 + `thm.schur-lemma` Schur 引理 + `cor.schur-scalar` 代数闭域上的 Schur 推论 + `prop.direct-sum-representation-universal` 直和表示的泛性质 + `prop.character-operations` 特征标的运算 + `ex.regular-representation` 正则表示 → `cor.regular-character-decomposition` 正则特征标的分解

对模分解比较维数得整数等式 $|G|=\sum_i d_i^2$。由直和的特征标公式，$\chi_{\mathrm{reg}}=\sum_i d_i\chi_{V_i}$。在群元素基上，左乘 $g$ 只把 $e_h$ 送到 $e_{gh}$。当 $g\ne1$ 时没有基向量不动，矩阵对角线全零。当 $g=1$ 时矩阵是单位矩阵，迹为 $|G|\cdot1_F$。
