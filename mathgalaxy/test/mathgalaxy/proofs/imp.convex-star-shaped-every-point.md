# 凸集在每一点处星形
`imp.convex-star-shaped-every-point` · 推出 · strong 边 · 根 `../`

`def.convex-set` 凸集 + `def.star-shaped-at-point` 关于一点的星形集 + `def.star-shaped` 星形集 → `thm.convex-star-shaped-every-point` 凸集在每一点处星形

设 $C$ 凸、$x_{0} \in C$。任取 $y \in C$ 与 $t \in [0,1]$，由凸性 $(1-t)x_{0}+ty \in C$；这正是关于 $x_{0}$ 星形的定义，故每个 $x_{0} \in C$ 都是星点。若 $C$ 非空，就能取到这样的点，故 $C$ 是星形集。∎
