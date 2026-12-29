# 在模的第一同构定理中取系数环为域
`imp.first-iso-vs-module` · 推出 · strong 边 · 根 `../`

`thm.first-iso-module` 模的第一同构定理 + `def.module-hom` 模同态 + `def.linear-isomorphism` 线性同构 + `prop.bijection-inverse` 双射与双侧逆 → `thm.first-iso-vs` 向量空间的第一同构定理

把系数域 $K$ 看成含幺环，$V,W$ 就是左 $K$-模，$T$ 保持加法和数乘，正是模同态。其核仍为映到零的向量全体，像仍为 $T(V)$，商模的陪集加法和标量作用就是商空间的运算。由 `thm.first-iso-module`，$v+\ker T\mapsto T(v)$ 给出模同构。它有双侧逆，故是双射，且保持加法和 $K$ 的作用，所以是线性同构。

> 以域为系数环，模的第一同构定理给出线性同构 $V/\ker T\cong\operatorname{im}T$。
