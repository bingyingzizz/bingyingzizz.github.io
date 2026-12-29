# 先验证幂次，再比较零化理想
`imp.similar-minimal` · 推出 · strong 边 · 根 `../`

`def.similarity` 相似 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 → `prop.similar-minimal` 相似矩阵有相同的极小多项式

零次幂为单位矩阵。若 $B^j=P^{-1}A^jP$，则 $B^{j+1}=P^{-1}A^jPP^{-1}AP=P^{-1}A^{j+1}P$。归纳并按多项式系数取线性组合即得公式。因此 $f(B)=0$ 当且仅当 $f(A)=0$，二者零化理想相同。由算子极小多项式的唯一性，它们的首一生成元相同。
