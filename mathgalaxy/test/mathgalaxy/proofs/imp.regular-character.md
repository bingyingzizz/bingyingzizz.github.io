# 在正则模的矩阵块中逐列计数
`imp.regular-character` · 推出 · strong 边 · 根 `../`

`cor.group-algebra-wedderburn` 群代数的 Wedderburn 分解 + `prop.character-operations` 特征标的运算 + `ex.regular-representation` 正则表示 → `cor.regular-character-decomposition` 正则特征标的分解

由群代数的 Wedderburn 分解，第 $i$ 块由 $d_i$ 列组成。左乘一个矩阵时，每一列独立地按同一矩阵变换，其他块的元素在该列上作用为零。因此每列给出一份 $V_i$，恰有 $d_i$ 份。

对模分解比较维数得整数等式 $|G|=\sum_i d_i^2$。由直和的特征标公式，$\chi_{\mathrm{reg}}=\sum_i d_i\chi_{V_i}$。在群元素基上，左乘 $g$ 只把 $e_h$ 送到 $e_{gh}$。当 $g\ne1$ 时没有基向量不动，矩阵对角线全零。当 $g=1$ 时矩阵是单位矩阵，迹为 $|G|\cdot1_F$。
