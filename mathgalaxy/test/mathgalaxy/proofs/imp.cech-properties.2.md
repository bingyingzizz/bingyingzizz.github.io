# 用覆盖筛的共同细化证明分离与粘合
`imp.cech-properties` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.filtered-exact` 滤过余极限正合 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `prop.cech-properties` Čech 函子的性质

**2a. $\widehat{H}T$ 分离。** 设 $[s],[t]\in\widehat{H}T(X)$（取公共定义域 $R$）在覆盖筛 $U$ 的每个成员 $f$ 上相等。令 $W$ 是 $R$ 中使 $s(h)=t(h)$ 的箭头 $h$ 组成的筛。对每个 $f\in U$，两类限制后相等，即在 $f^*R$ 中某个覆盖筛上一致，所以 $f^*W$ 覆盖。由传递公理，$W$ 覆盖，从而 $[s]=[t]$。

> 续见 proofs/imp.cech-properties.3.md
