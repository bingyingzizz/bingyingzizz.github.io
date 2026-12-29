# 用流的群性质把任意时刻的导数化到零时刻
`imp.flow-lie-derivative` · 推出 · strong 边 · 根 `../`

`def.lie-derivative` Lie 导数 + `thm.maximal-flow` 极大流定理 + `prop.differential-chain-rule` 切映射的链式法则 + `def.tensor-pullback` 张量场的拉回 + `prop.tensor-pullback-laws` 张量拉回的运算律 → `prop.flow-lie-derivative` 沿流拉回的时间导数

**(2)** 若 $\mathcal L_XT=0$，由 (1)，曲线 $t\mapsto(\varphi_t^*T)_p$ 在一个含 $0$ 的区间上导数恒为零，故为常值，等于它在 $t=0$ 处的值 $T_p$。反过来，若 $\varphi_t^*T=T$ 对每个 $t$ 成立，则在 $t=0$ 处求导得 $\mathcal L_XT=0$。∎
