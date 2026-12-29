# 按尺度构造离散开集族，再用递增闭集截去后续各层
`imp.metric-paracompact` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `def.discrete-family` 离散族 + `thm.wellordering` 良序定理 + `def.paracompact` 仿紧空间 → `thm.metric-paracompact` Stone 定理

**分层加细。** 将任意开覆盖 $\{U_\alpha\}$ 的指标良序，记 $a(x)$ 为包含 $x$ 的首个开集的指标。置 $r_n=2^{-n}$，$n\ge1$，令

$$V_{n,\alpha}=\bigcup\{B(x,r_n):a(x)=\alpha,\ B(x,3r_n)\subseteq U_\alpha\}.$$

舍去空集后，各集开且包含于 $U_\alpha$。对每个 $x$，充分小的 $3r_n$ 使 $B(x,3r_n)\subseteq U_{a(x)}$，故这些开集覆盖全空间。若 $\alpha<\beta$，构造两集所用的球心 $x,y$ 满足 $y\notin U_\alpha$，故 $d(x,y)\ge3r_n$。若 $z\in B(x,r_n)$ 且 $w\in B(y,r_n)$，则由三角不等式 $d(z,w)\ge d(x,y)-d(x,z)-d(y,w)>r_n$。因此 $V_{n,\alpha}$ 与 $V_{n,\beta}$ 中任意两点相距大于 $r_n$，任一半径 $r_n/2$ 的开球至多遇到该层一个成员。

> 续见 proofs/imp.metric-paracompact.2.md
