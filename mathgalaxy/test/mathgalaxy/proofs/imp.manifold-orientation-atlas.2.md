# 比较坐标标架并逐卡粘合方向
`imp.manifold-orientation-atlas` · 推出 · strong 边 · 根 `../`

`def.orientable-manifold` 可定向流形 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 → `prop.manifold-orientation-atlas` 定向的图册判据

给定 `def.orientable-manifold` 中的定向，在局部连续正向标架下比较坐标标架。变基矩阵连续（逆矩阵由余子式除以行列式给出），由 `prop.det-invertible` 行列式不为零，故符号局部恒定，在连通图卡上恒定。由 `thm.det-multiplicative`，变基时符号相乘，得到所写公式。重叠域可以不连通，等式逐点成立。

> 续见 proofs/imp.manifold-orientation-atlas.3.md
