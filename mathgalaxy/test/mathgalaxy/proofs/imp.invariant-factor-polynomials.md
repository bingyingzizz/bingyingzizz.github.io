# 直和的特征多项式相乘，零化条件逐块检验
`imp.invariant-factor-polynomials` · 推出 · strong 边 · 根 `../`

`thm.rational-canonical-form` 有理标准形 + `prop.companion-cyclic` 友矩阵的循环向量与两个多项式 + `prop.similar-minimal` 相似矩阵有相同的极小多项式 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.invariant-factor-polynomials` 从不变因子读出特征多项式和极小多项式

由有理标准形、特征多项式的相似不变性和极小多项式的相似不变性，可在分块友矩阵上计算。由分块三角矩阵的行列式公式，原矩阵的特征多项式是各块特征多项式的乘积。每个友矩阵的特征多项式和极小多项式都等于相应的 $d_i$。

> 续见 proofs/imp.invariant-factor-polynomials.2.md
