# 局部存在 $+$ 紧性 $\implies$ 有限端点必逃逸，紧流形上处处完备
`imp.mf2-flow-complete` · 推出 · strong 边 · 根 `../`

`def.maximal-flow` 极大流 + `thm.flow-local` 局部流 + `thm.maximal-flow` 极大流定理 + `def.compact` 紧 → `thm.flow-complete` 流完备性

由 `thm.maximal-flow`，极大流的域开，各时间截面是含 $0$ 的区间。具体地，对任意 $t\in J_q$，从 $\gamma_q(t)$ 出发的局部解平移时间后与原解在公共区间上相等。由极大性，其定义区间也包含于 $J_q$，故 $t$ 是内点。

**紧集附近的统一时间。** 对非空紧集 $K$ 中每个 $y$，局部流定理给出开邻域 $V_y$ 和 $\varepsilon_y>0$，使从任意 $z\in V_y$ 出发的解都存在于 $(-\varepsilon_y,\varepsilon_y)$。选取有限子覆盖 $V_{y_1},\ldots,V_{y_m}$，令 $\delta=\min_i\varepsilon_{y_i}>0$。

> 续见 proofs/imp.mf2-flow-complete.2.md
