# 在坐标中对代表曲线求导，再复合像曲线
`imp.mf-diff-chain-rule` · 推出 · strong 边 · 根 `../`

`def.differential-map` 切映射 + `def.smooth-map` 光滑映射 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `def.jacobian` Jacobi 矩阵 + `thm.chain-rule-multi` 多元链式法则 + `prop.smooth-map-local-composition` 光滑映射的局部判据与复合 → `prop.differential-chain-rule` 切映射的链式法则

令 $\xi$ 为第 $j$ 个标准基向量，例如取 $\gamma(t)=\varphi^{-1}(x+t\xi)$，其中 $|t|$ 充分小。像曲线速度的第 $i$ 个坐标是 $\partial_j\widehat F^i(x)$，这正是 Jacobi 矩阵的第 $(i,j)$ 元。

最后，由 `prop.smooth-map-local-composition`，复合 $G\circ F$ 光滑；直接对曲线取像得到
$$\mathrm d(G\circ F)_p(v)=[G\circ(F\circ\gamma)]=\mathrm dG_{F(p)}(\mathrm dF_p(v)).$$
恒等映射保持每个曲线类。
