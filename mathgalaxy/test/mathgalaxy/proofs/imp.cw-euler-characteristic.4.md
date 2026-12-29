# 用穿孔胞腔覆盖计算逐次粘接的贡献
`imp.cw-euler-characteristic` · 推出 · strong 边 · 根 `../`

`def.cw-complex` CW 复形 + `prop.homology-path-components` 同调的分支直和 + `prop.point-homology` 一点的奇异同调 + `prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `thm.quotient-product` 商映射与局部紧空间作积 → `thm.cw-euler-characteristic` 胞腔 Euler 公式

**秩的交错和。** 由 `thm.homotopy-invariance`，$h(U)=h(A)$，又由一点的同调得 $h(V)=1$。再由 `thm.sphere-homology`，交集的交错秩为 $1+(-1)^{m-1}$，这里 $m=1$ 时球面是两个点。归纳假设保证 $A$ 的交错秩有定义，故由 `prop.mv-euler-additivity`，$Y$ 的交错秩也有定义，且
$$h(Y)=h(U)+h(V)-h(U\cap V)=h(A)+1-(1+(-1)^{m-1})=h(A)+(-1)^m.$$
归纳即得公式。最后由`thm.homotopy-invariance`得同伦不变性。
