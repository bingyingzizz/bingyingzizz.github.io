# 逐纤维写出同构并比较基的次序
`imp.complexification-decomposition` · 推出 · strong 边 · 根 `../`

`def.complexified-bundle` 复化丛 + `def.oriented-vector-bundle` 定向向量丛 + `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据 + `prop.bundle-operations-smooth` 丛运算的光滑结构 + `prop.complex-bundle-real-orientation` 复向量丛的复定向良定义 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.complexification-decomposition` 复化丛的分解

复定向的良定义性见 `prop.complex-bundle-real-orientation`。设 $(e_1,\ldots,e_k)$ 是 $E_p$ 的正向基。直和定向由 $(e_1,\ldots,e_k,ie_1,\ldots,ie_k)$ 给出，复定向由 $(e_1,ie_1,\ldots,e_k,ie_k)$ 给出，这里把 $e_j\otimes1$ 与 $e_j\otimes i$ 简记为 $e_j$ 与 $ie_j$。从前一次序调整到后一次序时，$ie_j$ 须越过 $e_{j+1},\ldots,e_k$ 这 $k-j$ 个向量。总共需要 $\sum_{j=1}^k(k-j)=k(k-1)/2$ 次相邻对换，所以两个定向相差 $(-1)^{k(k-1)/2}$。

> 续见 proofs/imp.complexification-decomposition.4.md
