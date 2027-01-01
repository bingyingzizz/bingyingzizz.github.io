# 在左不变标架上计算外微分
`imp.mf2-maurer-cartan` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-form-evaluation` 左不变形式的求值同构 + `prop.left-invariant-fields` 左不变场的求值与括号 + `prop.exterior-derivative-one-form` 一形式外微分的括号公式 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 + `def.lie-algebra-structure-constants` Lie 代数的结构常数 + `def.maurer-cartan-form` Maurer–Cartan 形式 → `thm.maurer-cartan` Maurer–Cartan 方程

**Lie 代数值形式。** 对 $v\in T_gG$，$\omega^i_g(v)=\omega^i_e\bigl(\mathrm d(L_{g^{-1}})_g(v)\bigr)$，乘 $e_i$ 后求和即得 $\omega_g(v)=\mathrm d(L_{g^{-1}})_g(v)$。按约定，
$$[\omega\wedge\omega](X,Y)=2\sum_{j,k}\omega^j(X)\omega^k(Y)[e_j,e_k]=\sum_{j,k}(\omega^j\wedge\omega^k)(X,Y)[e_j,e_k],$$
第二个等号用到 $[e_j,e_k]$ 对 $j,k$ 反称。将分量等式乘 $e_i$ 再求和，右边成为 $-\tfrac12[\omega\wedge\omega]$，即得 Maurer–Cartan 方程。∎
