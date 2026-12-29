# 沿领口加厚后计算交错秩
`imp.eulerchar-connected-sum` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数 → `prop.eulerchar-connected-sum` 连通和的 Euler 示性数

**沿边界粘合。** 把接缝的领口写成 $S^1\times(-1,1)$。两侧各越过接缝至对侧领口的一半，得到两个开集。沿第二坐标将多出的半领口推回零，就分别形变收缩到原去盘部分；交为 $S^1\times(-1/2,1/2)$，仍形变收缩到圆。再次应用同一开覆盖公式得到
$$\chi(M\#N)=\chi(M^\circ)+\chi(N^\circ)-\chi(S^1)=\chi(M)+\chi(N)-2.$$
