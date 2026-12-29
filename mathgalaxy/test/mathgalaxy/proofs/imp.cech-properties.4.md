# 用覆盖筛的共同细化证明分离与粘合
`imp.cech-properties` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.filtered-exact` 滤过余极限正合 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `prop.cech-properties` Čech 函子的性质

对 $h:Z\to X$ 属于 $W$，满足 $\eta_T(t(h))=\xi_h$ 的 $t(h)\in T(Z)$ 唯一，因为 $T$ 分离。唯一性也保证这些截面与限制相容，得到 $t:W\to T$。对每个 $f\in U$，$[t]|_f$ 与 $\xi_f$ 在 $f^*W$ 上一致，由已证的分离性，二者相等。因此 $[t]$ 就是所求粘合。

> 续见 proofs/imp.cech-properties.5.md
