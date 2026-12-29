# 把周期和化为一维表示的特征标内积
`imp.dirichlet-orthogonality` · 推出 · strong 边 · 根 `../`

`def.character-inner-product` 特征标配对 + `prop.zmodn-units` 剩余类环的单位群 + `thm.character-orthogonality` 不可约特征标的正交性 + `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性 + `thm.fundamental-algebra` 代数基本定理 → `cor.dirichlet-orthogonality` Dirichlet 特征标的正交性

对 $g\in G$，非零特征标值是单位根，所以 $\psi(g^{-1})=\psi(g)^{-1}=\overline{\psi(g)}$。于是特征标配对（`def.character-inner-product`）的求和项成为 $\chi(g)\overline{\psi(g)}$，与 `def.group-function-hermitian-inner-product` 的求和项相同。不可逆类上的项为零，且由 `prop.zmodn-units` 有 $|G|=\varphi(n)$，故题中的平均正是该内积。由代数基本定理，$\mathbb C$ 代数闭，又因特征为零，$|G|$ 在其中非零，于是可用不可约特征标的正交性得到公式。

> 续见 proofs/imp.dirichlet-orthogonality.3.md
