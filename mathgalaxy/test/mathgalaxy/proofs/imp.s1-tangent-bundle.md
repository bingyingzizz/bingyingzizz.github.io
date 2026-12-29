# 用旋转的速度场给出整体标架
`imp.s1-tangent-bundle` · 推出 · strong 边 · 根 `../`

`thm.regular-level-set` 正则水平集定理 + `prop.bundle-section-frame` 整体标架判据 → `ex.s1-tangent-bundle` 圆的切丛是平凡丛

$S^1$ 是 $z\mapsto|z|^2$ 在 $\mathbb C=\mathbb R^2$ 上取值为 $1$ 的水平集。由 `thm.regular-level-set`，$T_zS^1$ 由与 $z$ 正交的向量组成，它是一维空间。$iz$ 与 $z$ 正交且 $|iz|=1$，所以 $z\mapsto iz$ 是 $S^1$ 上处处非零的切向量场。它是 $\mathbb C$ 上线性映射的限制，因而光滑。

$TS^1$ 的秩为一，这一个截面就组成整体标架。由 `prop.bundle-section-frame`，$TS^1$ 平凡，相应的丛同构把 $(z,\lambda)$ 送到 $\lambda\,iz$。∎
