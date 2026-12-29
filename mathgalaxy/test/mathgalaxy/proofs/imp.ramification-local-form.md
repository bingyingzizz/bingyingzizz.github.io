# 开根吸收非零全纯因子
`imp.ramification-local-form` · 推出 · strong 边 · 根 `../`

`def.branched-cover` 分支覆盖 + `def.ramification-index` 分歧指数 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.inverse-function` 逆映射定理 → `prop.ramification-local-form` 分歧指数的局部标准形

**阶有限。** 记 $r=p(q)$。设 $W$ 是 $Y$ 中具有如下性质的点的集合：$p$ 在该点的某个邻域内恒为 $r$。$W$ 是开集。若 $y$ 在 $W$ 的闭包中，则由连续性 $p(y)=r$。在 $y$ 处取坐标，$p$ 的坐标表达式减去 $r$ 的坐标后，在趋于 $y$ 的一列异于 $y$ 的点上为零，或者 $y$ 本身在 $W$ 中。由 `prop.zero-isolated`，两种情形下它都在 $y$ 附近恒为零，故 $y\in W$。于是 $W$ 既开又闭。$Y$ 连通而 $p$ 不恒定，所以 $W$ 为空。因此在 $q$ 处取坐标 $t$，在 $r$ 处取坐标 $w$，两者都以该点为原点，就有
$$w\circ p=t^e u(t),\qquad e\ge1,\quad u(0)\ne0.$$
其中 $u$ 全纯。

> 续见 proofs/imp.ramification-local-form.2.md
