# 沿 Jordan 边界短连接，识别有界互补分量
`imp.q23-jordan-small-component` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `def.connected` 连通与连通分量 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域

再证 $W_j\subset\Omega$。$\Gamma$ 的无界外部连通、无界且不交 $J_j\subset\overline\Omega$，所以在 $J_j$ 的无界外部。$\Gamma$ 上每点又都是该外部的极限点，故 $\Gamma$ 也不可能落入开集 $W_j$。于是 $W_j\subset\Omega$。由 Jordan 曲线定理，$\partial W_j=J_j$，且 $J_j\cap\Omega=A_j$，故 $W_j$ 在 $\Omega\setminus A_j$ 中开且闭、连通，是其中一个连通分支。因 $a_j\in\Gamma$ 而固定 $p$ 到 $\Gamma$ 的距离为正，充分大 $j$ 时 $p$ 不属于 $W_j$，也不属于 $A_j$。假设补集恰有两个分支，故 $W_j$ 正是不含 $p$ 的分支。
