# 反转时间并在两个闭时间段上拼接
`imp.relative-homotopy-equivalence` · 推出 · strong 边 · 根 `../`

`def.relative-homotopy-maps` 相对映射同伦 + `prop.pasting-closed-cover` 有限闭覆盖的粘贴引理 + `def.product-topology` 积拓扑 → `prop.relative-homotopy-equivalence` 相对同伦是等价关系

设各同伦都相对于 $A$。常值形变 $F(x,t)=f(x)$ 给出自反性，$F(x,1-t)$ 给出对称性。若 $F$ 从 $f$ 到 $g$，$G$ 从 $g$ 到 $h$，分别在 $t\le1/2$ 和 $t\ge1/2$ 取 $F(x,2t)$ 与 $G(x,2t-1)$。两式在交界均为 $g(x)$，且在相应闭片上连续。按 `def.product-topology`，投影到时间坐标连续，故 $X\times[0,1/2]$ 与 $X\times[1/2,1]$ 作为闭区间的原像都闭。由 `prop.pasting-closed-cover`，拼成的映射连续。对 $a\in A$，三个映射的值 $f(a)=g(a)=h(a)$ 相同，以上构造始终取这个值。
