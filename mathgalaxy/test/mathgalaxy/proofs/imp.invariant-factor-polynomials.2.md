# 直和的特征多项式相乘，零化条件逐块检验
`imp.invariant-factor-polynomials` · 推出 · strong 边 · 根 `../`

`thm.rational-canonical-form` 有理标准形 + `prop.companion-cyclic` 友矩阵的循环向量与两个多项式 + `prop.similar-minimal` 相似矩阵有相同的极小多项式 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.det-block-triangular` 分块三角矩阵的行列式 → `prop.invariant-factor-polynomials` 从不变因子读出特征多项式和极小多项式

多项式作用在分块对角矩阵上逐块计算。由 `prop.operator-minimal-polynomial`，零化整个矩阵当且仅当它是每个 $d_i$ 的倍数。因这些多项式形成整除链，只需是 $d_s$ 的倍数。因此极小多项式就是 $d_s$。
