# 低次微分及不动点提升的直接追踪
`imp.low-degree` · 推出 · strong 边 · 根 `../`

`thm.h1-crossed` 一维上同调与交叉同态 + `def.invariant-functor` 不变量函子 + `def.crossed-homomorphism` 交叉同态 → `prop.low-degree-exact` 低次正合列

**从零次上链出发。** 由 `thm.h1-crossed`，对 $m\in M$，上边缘是交叉同态 $g\mapsto gm-m$，核为 $M^G$。由 $H^1(G,M)=Z^1(G,M)/\operatorname{im}\delta^0$ 得第一条正合列。作用平凡时，所有一次上边缘都为零，交叉同态条件成为普通的群同态条件，故 $H^1(G,M)\cong\operatorname{Hom}_{\mathbf{Grp}}(G,M)$。

> 续见 proofs/imp.low-degree.2.md
