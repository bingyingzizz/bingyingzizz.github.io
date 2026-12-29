# 紧集穷竭后从有限球族中选取不交子族
`imp.covering-compact` · 推出 · strong 边 · 根 `../`

`prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `prop.measure-basic` 测度的基本性质 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.compact` 紧 + `def.metric-space` 距离空间 → `lem.covering` 覆盖引理

每次选取剩余球中半径最大的球，删去它及所有与它相交的球，直到取完。选出的球两两不交。若半径 $r$ 的球因与半径 $R$ 的入选球相交而被删，则其中任一点距入选球心小于 $R+2r\le3R$。故将入选球半径扩大三倍即覆盖 $K_j$。由球体积的缩放公式及次可加性，$c<m(K_j)\le3^n\sum_i m(B_i)$。
