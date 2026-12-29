# 比较坐标标架并逐卡粘合方向
`imp.manifold-orientation-atlas` · 推出 · strong 边 · 根 `../`

`def.orientable-manifold` 可定向流形 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 → `prop.manifold-orientation-atlas` 定向的图册判据

图卡的像局部有开球或球与半空间的相对开交集作为凸邻域，故定义域的连通分量开，可逐分量限制。先设 $n>0$。由 `prop.tangent-space-boundary-coordinates`，坐标标架在边界仍是一组基，从 $\varphi$ 的坐标标架到 $\psi$ 坐标中的分量矩阵正是 $D(\psi\circ\varphi^{-1})$。

> 续见 proofs/imp.manifold-orientation-atlas.2.md
