# 按尺度构造离散开集族，再用递增闭集截去后续各层
`imp.metric-paracompact` · 推出 · strong 边 · 根 `../`

`prop.metric-sigma-discrete-refinement` 度量空间开覆盖的可数层离散加细 + `def.metric-space` 距离空间 + `def.discrete-family` 离散族 + `def.paracompact` 仿紧空间 → `thm.metric-paracompact` Stone 定理

这里 $d(x,D)=\inf_{z\in D}d(x,z)$（$D\ne\emptyset$）。用三角不等式 $d(x,z)\le d(x,y)+d(y,z)$ 对 $z\in D$ 取下确界并交换 $x,y$，得 $|d(x,D)-d(y,D)|\le d(x,y)$，故它连续。当补集为空时 $F_n=X$，也闭。因此 $F_n$ 闭，且 $F_n\subseteq A_n$。因 $A_n$ 递增而 $r_n$ 递减，$F_n$ 递增。任一点都在某个 $A_m$ 中，故存在 $r>0$ 使 $B(x,2r)\subseteq A_m$。取 $n\ge m$ 使 $r_n<r$，则对每个 $y\in B(x,r)$ 都有 $d(y,X\setminus A_n)\ge r>r_n$（补集为空也成立），故 $B(x,r)\subseteq F_n$，该点在 $F_n$ 的内部。

> 续见 proofs/imp.metric-paracompact.3.md
