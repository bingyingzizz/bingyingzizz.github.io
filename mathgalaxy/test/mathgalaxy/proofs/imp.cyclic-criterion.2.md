# 比较循环子空间的维数与最大不变因子的次数
`imp.cyclic-criterion` · 推出 · strong 边 · 根 `../`

`prop.cyclic-annihilator` 循环子空间的基与向量零化理想 + `thm.matrix-linear-map` 线性映射 ⟷ 矩阵 + `prop.invariant-factor-polynomials` 从不变因子读出特征多项式和极小多项式 + `thm.rational-canonical-form` 有理标准形 + `prop.companion-cyclic` 友矩阵的循环向量与两个多项式 → `cor.cyclic-criterion` 循环向量存在的多项式判据

反之若两者相等，由同一公式，整除链中只有一个非常数因子。有理标准形于是只有一个友矩阵块。记该块为 $C$，写 $A=PCP^{-1}$。由友矩阵的循环性，$e_1$ 的各次像张成整个坐标空间。因 $A^jPe_1=PC^je_1$，坐标为 $Pe_1$ 的向量就是 $T$ 的循环向量。
