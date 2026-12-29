# 用覆盖筛的共同细化证明分离与粘合
`imp.cech-properties` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.filtered-exact` 滤过余极限正合 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `prop.cech-properties` Čech 函子的性质

**2b. $T$ 分离时 $\widehat{H}T$ 是层。** 分离性已证。设 $U\in J(X)$，$(\xi_f)_{f\in U}$ 是相容族。令 $W$ 为 $U$ 中使 $\xi_h$ 来自某个实际截面的箭头 $h$ 组成的筛。对任意 $f\in U$，将 $\xi_f$ 写为某个覆盖筛上的类。在该筛的每个箭头 $g$ 上，$\xi_{fg}=\xi_f|_g$ 来自实际截面，故 $f^*W$ 覆盖。由传递公理，$W$ 覆盖。

> 续见 proofs/imp.cech-properties.4.md
