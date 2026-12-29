# 比较坐标标架并逐卡粘合方向
`imp.manifold-orientation-atlas` · 推出 · strong 边 · 根 `../`

`def.orientable-manifold` 可定向流形 + `prop.tangent-space-boundary-coordinates` 带边切空间的坐标刻画 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-multiplicative` 行列式的乘性 → `prop.manifold-orientation-atlas` 定向的图册判据

反之，按符号规定每张卡的坐标标架为正或负。相容式恰好保证重叠处两种规定相同。负号卡上只把标架的首向量取负，便有连续正向标架，不必改变图卡。零维时逐单点标号，相容式只要求同一点的标号一致。两套带符号的卡给出同一定向恰在它们的并仍相容时成立。加入所有相容的卡便得唯一的极大代表。

> 续见 proofs/imp.manifold-orientation-atlas.4.md
