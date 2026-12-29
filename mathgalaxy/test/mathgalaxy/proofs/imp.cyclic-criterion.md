# 比较循环子空间的维数与最大不变因子的次数
`imp.cyclic-criterion` · 推出 · strong 边 · 根 `../`

`prop.cyclic-annihilator` 循环子空间的基与向量零化理想 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `prop.invariant-factor-polynomials` 从不变因子读出特征多项式和极小多项式 + `thm.rational-canonical-form` 有理标准形 + `prop.companion-cyclic` 友矩阵的循环向量与两个多项式 → `cor.cyclic-criterion` 循环向量存在的多项式判据

零维取零向量，两多项式均为一。设维数为 $n>0$。选基得 $T$ 的矩阵 $A$，则 $\chi_T=\chi_A$。由于复合对应矩阵乘法，$f(T)$ 对应 $f(A)$，故 $\mu_T=\mu_A$。若 $v$ 是循环向量，由循环子空间的基定理，$\deg\mu_v=n$。算子的极小多项式属于 $I_v$，故其次数至少为 $n$。由不变因子的多项式公式，最后一个因子次数已达 $n$，而所有因子的次数之和为 $n$，所以只有这一个因子，两多项式相等。

> 续见 proofs/imp.cyclic-criterion.2.md
