# 通过评价与光滑截断函数证明双向对应
`imp.affine-connection-bundle-equivalence` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.affine-connection` 仿射联络 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `def.bundle-section` 丛的截面 + `def.vector-field` 向量场 + `thm.smooth-partition-unity` 光滑单位分解 + `def.form-on-manifold` 微分形式 → `prop.affine-connection-bundle-equivalence` 切丛联络与仿射联络等价

同样，把 $X|_U=\sum_i X^i\partial_i$ 的系数 $X^i$ 乘以 $\rho$ 并补零得到整体光滑函数 $h_i$。在 $p$ 附近 $X=\sum_i h_iE_i$，故
$$\nabla_XY(p)=\sum_i X^i(p)\nabla_{E_i}Y(p).$$
右侧只依赖 $X_p$

> 续见 proofs/imp.affine-connection-bundle-equivalence.9.md
