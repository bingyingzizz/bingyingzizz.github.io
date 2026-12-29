# 逐纤维写出同构并比较基的次序
`imp.complexification-decomposition` · 推出 · strong 边 · 根 `../`

`def.complexified-bundle` 复化丛 + `def.oriented-vector-bundle` 定向向量丛 + `prop.bundle-isomorphism-criterion` 丛同构的逐纤维判据 + `prop.bundle-operations-smooth` 丛运算的光滑结构 + `prop.complex-bundle-real-orientation` 复向量丛的复定向良定义 + `prop.pullback-bundle-smooth` 拉回丛的光滑结构与复合 → `prop.complexification-decomposition` 复化丛的分解

**第 3 条。** 在 $V_p$ 上令
$$\lambda:V_p\otimes_{\mathbb R}\mathbb C\longrightarrow V_p\oplus\overline{V_p},\qquad\lambda(v\otimes z)=(zv,\bar zv),$$
其中两个分量都用 $V_p$ 的标量乘法书写。对 $z'\in\mathbb C$，$\lambda(z'\cdot(v\otimes z))=(z'zv,\bar z'\bar zv)$。第二个分量正是 $\overline{V_p}$ 中标量 $z'$ 作用于 $\bar zv$ 的结果，所以 $\lambda$ 是复线性映射。每个元素可唯一写成 $v\otimes1+w\otimes i$，它的像为 $(v+iw,v-iw)$。给定 $(a,b)$，方程 $v+iw=a$、$v-iw=b$ 有唯一解 $v=(a+b)/2$，

> 续见 proofs/imp.complexification-decomposition.5.md
