# 距离函数的 Lipschitz 性、补集分支中的定半径小球
`imp.q23-runge-exhaustion` · 推出 · strong 边 · 根 `../`

`cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.compact` 紧 + `def.connected` 连通与连通分量 → `prop.planar-runge-exhaustion` 平面开集的 Runge 穷竭

$B(w,1/n)\subset\mathbb{C}\setminus K_n$，它连通且含 $z\in D$，所以 $B(w,1/n)\subset D$，$w\in D\cap(\mathbb{C}\setminus\Omega)$。有限性：闭圆盘 $\overline B(0,n)$ 由 `cor.heine-borel` 为紧集，可用有限个半径为 $1/(2n)$ 的开球覆盖。每个有界分支都含有上述半径为 $1/n$ 的球，故必含某个覆盖球的球心。不同分支不相交，所以有界分支只有有限个。$\square$
