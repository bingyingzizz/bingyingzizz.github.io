# 把多项式作用在固定向量上
`imp.cyclic-annihilator` · 推出 · strong 边 · 根 `../`

`prop.monic-ideal-generator` 多项式理想的唯一首一生成元 + `thm.division-algorithm` 带余除法 + `thm.first-iso-module` 模的第一同构定理 + `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据 → `prop.cyclic-annihilator` 循环子空间的基与向量零化理想

循环子空间对 $T$ 不变，而包含 $v$ 的不变子空间必包含每个 $T^jv$，故它最小。由 $(fg)(T)=f(T)g(T)$，映射 $f\mapsto f(T)v$ 是模同态，像为循环子空间，核为 $I_v$。算子的极小多项式也消去 $v$，所以此核非零。由首一生成元定理和模的第一同构定理得到所述同构。

用带余除法，每个陪集都由唯一的次数低于 $m$ 的余式代表，故 $1,x,\ldots,x^{m-1}$ 的像是一组基。将其送过同构便得到所求基。若 $v=0$，则 $\mu_v=1$，商模为零，所列的是空基。
