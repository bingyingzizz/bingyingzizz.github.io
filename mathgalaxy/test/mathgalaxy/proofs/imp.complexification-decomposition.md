# 逐纤维写出同构并比较基的次序
`imp.complexification-decomposition` · 推出 · strong 边 · 根 `../`

`def.complexified-bundle` 复化丛 + `def.oriented-vector-bundle` 定向向量丛 + `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据 + `prop.bundle-operations-smooth` 丛运算的光滑结构 + `prop.complex-bundle-real-orientation` 复向量丛的复定向良定义 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.complexification-decomposition` 复化丛的分解

下面的映射都由各纤维上的自然线性映射给出。在 $E,E',V$ 的局部标架下，它们的矩阵元是常数，所以映射光滑。只要逐纤维可逆，由 `prop.bundle-isomorphism-criterion` 就得到丛同构。

**第 1 条。** 在 $E_p\otimes_{\mathbb R}\mathbb C$ 上令 $\kappa(v\otimes z)=v\otimes\bar z$。它可逆，且 $\kappa(z'\cdot w)=\bar z'\cdot\kappa(w)$。右边正是 $\overline{E_{\mathbb C}}$ 中标量 $z'$ 的作用，所以 $\kappa:E_{\mathbb C}\to\overline{E_{\mathbb C}}$ 是复线性同构。

> 续见 proofs/imp.complexification-decomposition.2.md
