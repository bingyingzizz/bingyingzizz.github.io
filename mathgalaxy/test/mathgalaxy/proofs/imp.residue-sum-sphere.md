# 有限点与无穷远点的留数和
`imp.residue-sum-sphere` · 推出 · strong 边 · 根 `../`

`thm.residue` 留数定理 + `prop.residue-radius-independent` 留数与积分圆周的半径无关 → `prop.residue-sum-sphere` 有限点与无穷远点的留数和

取足够大的圆盘使所有 $a_j$ 严格在内部。对该圆盘用留数定理，正向圆周积分除以 $2\pi i$ 等于有限点的留数和。由 `prop.residue-radius-independent`，取这个大圆即可计算无穷远点的留数。按定义中的负号，同一商等于 $-\operatorname{Res}(f,\infty)$。
