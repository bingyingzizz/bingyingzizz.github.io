# 用紧性统一缩小目标圆盘，再由连通性得到常数
`imp.branched-cover-degree` · 推出 · strong 边 · 根 `../`

`prop.ramification-local-form` 分歧指数的局部标准形 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `def.covering-space` 覆叠空间 → `prop.branched-cover-degree` 分支覆盖的次数与纤维重数

**纤维的邻域。** 固定 $r$ 和以 $r$ 为原点的坐标 $w$。由同一命题，对每个原像点 $q$ 可取坐标圆盘，使 $w\circ p=z^{e_q}$，并可使这有限个圆盘两两不交。它们的并在 $Y$ 中的补集闭，在闭映射 $p$ 下的像也闭，且不含 $r$。取 $\rho>0$ 充分小，使 $V=\{|w|<\rho\}$ 避开这个像，且各 $U_q=\{|z|<\rho^{1/e_q}\}$ 都落在所取的圆盘内。于是 $p^{-1}(V)$ 恰为各 $U_q$ 的不交并。

> 续见 proofs/imp.branched-cover-degree.3.md
