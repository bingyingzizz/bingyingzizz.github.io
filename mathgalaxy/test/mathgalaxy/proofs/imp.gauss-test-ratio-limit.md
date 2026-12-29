# 比值极限不为一时用比值判别法，等于一时用 Gauss 判别法
`imp.gauss-test-ratio-limit` · 推出 · strong 边 · 根 `../`

`prop.ratio-test-eventual` 比值判别法（最终控制与上下极限形式） + `thm.gauss-test` Gauss 判别法 → `cor.gauss-test-ratio-limit` 带首项常数的 Gauss 判别法

因 $a_n/a_{n+1}>0$ 且趋于 $\lambda$，故 $\lambda\ge0$。

若 $\lambda=0$，则 $a_n/a_{n+1}\to0$，于是最终 $a_{n+1}/a_n\ge1$，由 `prop.ratio-test-eventual` 级数发散。

若 $\lambda>0$，则 $a_{n+1}/a_n\to1/\lambda$。当 $\lambda>1$ 时 $1/\lambda<1$，级数收敛；当 $0<\lambda<1$ 时 $1/\lambda>1$，级数发散（两种情形都用比值判别法）。

若 $\lambda=1$，假设正是 `thm.gauss-test` 的条件（取 $\delta=1$），故 $\mu>1$ 时收敛，$\mu\le1$ 时发散。∎
