# 用特征多项式保证零化理想非零
`imp.operator-minimal-polynomial` · 推出 · strong 边 · 根 `../`

`thm.cayley-hamilton` Cayley–Hamilton 定理 + `prop.char-poly-basic` 特征多项式的系数与根 + `prop.monic-ideal-generator` 多项式理想的唯一首一生成元 → `prop.operator-minimal-polynomial` 算子极小多项式的存在唯一性与整除判据

由于 $T^iT^j=T^{i+j}$，逐项相乘可得 $(fg)(T)=f(T)g(T)$。代入还保持加减法，所以 $I_T$ 是理想。由 Cayley–Hamilton 定理，特征多项式 $\chi_T$ 属于 $I_T$，而它是首一多项式，故 $I_T$ 非零。由首一生成元定理，$I_T$ 有唯一的最低次首一元素，并由它生成。这正是定义中的 $\mu_T$。
