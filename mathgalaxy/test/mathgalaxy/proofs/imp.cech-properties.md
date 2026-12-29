# 用覆盖筛的共同细化证明分离与粘合
`imp.cech-properties` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.filtered-exact` 滤过余极限正合 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `prop.cech-properties` Čech 函子的性质

按定义 $\widehat{H}T(X)=\varinjlim_{R\in J(X)}\operatorname{Hom}(R,T)$，覆盖筛按反包含定向（两个覆盖筛的交仍覆盖）。元素写成 $[t]$，$t:R\to T$；$[s]=[t]$ 当且仅当二者在某个更小的覆盖筛上一致。$\eta_T:T\to\widehat{H}T$ 是典范映射。对 $(f:Y\to X)\in R$，$f^{*}R$ 是极大筛，故 $[t]|_f=\eta_T(t(f))$。

**1.（左正合）** 对固定的 $R$，$\operatorname{Hom}(R,-)$ 由 `prop.representable-preserves-limits` 保极限。再由 `prop.filtered-exact`，集合中滤过余极限与有限极限交换。故 $\widehat{H}$ 保有限极限。

> 续见 proofs/imp.cech-properties.2.md
