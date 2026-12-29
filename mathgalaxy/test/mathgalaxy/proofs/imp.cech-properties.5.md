# 用覆盖筛的共同细化证明分离与粘合
`imp.cech-properties` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.filtered-exact` 滤过余极限正合 + `prop.representable-preserves-limits` 可表函子保所有极限 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `prop.cech-properties` Čech 函子的性质

**3.** $\eta_T(x)=\eta_T(y)$ 当且仅当 $x,y$ 在某个覆盖筛上一致，故 $\eta_T$ 单 $\iff$ $T$ 分离。若 $T$ 是层，$\operatorname{Hom}(R,T)\cong T(X)$ 对每个覆盖筛成立，故 $\eta_T$ 是同构。反之若 $\eta_T$ 是同构，则 $T$ 分离，由 2b，$\widehat{H}T\cong T$ 是层。$\blacksquare$
