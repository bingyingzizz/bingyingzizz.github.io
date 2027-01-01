# 在左不变标架上计算外微分
`imp.mf2-maurer-cartan` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-form-evaluation` 左不变形式的求值同构 + `prop.left-invariant-fields` 左不变场的求值与括号 + `prop.exterior-derivative-one-form` 一形式外微分的括号公式 + `def.lie-algebra-of-group` Lie 群的 Lie 代数 + `def.lie-algebra-structure-constants` Lie 代数的结构常数 + `def.maurer-cartan-form` Maurer–Cartan 形式 → `thm.maurer-cartan` Maurer–Cartan 方程

令 $E_j(g)=\mathrm d(L_g)_e(e_j)$。由左不变性，$\omega^i_g(E_j(g))=\omega^i_e(e_j)=\delta^i_j$ 为常数。又左不变场在括号下封闭，所以 $[E_j,E_k]=\sum_a c^a_{\ jk}E_a$。代入上式得
$$\mathrm d\omega^i(E_j,E_k)=-\omega^i([E_j,E_k])=-c^i_{\ jk}.$$
而
$$-\tfrac12\sum_{a,b}c^i_{\ ab}(\omega^a\wedge\omega^b)(E_j,E_k)
=-\tfrac12(c^i_{\ jk}-c^i_{\ kj})=-c^i_{\ jk}.$$
这些场在每点构成基，故两边作为二形式相等。

> 续见 proofs/imp.mf2-maurer-cartan.3.md
