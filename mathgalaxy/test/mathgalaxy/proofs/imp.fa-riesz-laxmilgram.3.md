# 用 Riesz 表示构造算子，由下界和正交分解证明满射
`imp.fa-riesz-laxmilgram` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.projection-subspace` 闭子空间的正交投影 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `def.hilbert-space` Hilbert 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 → `thm.lax-milgram` Lax–Milgram 定理

**可逆。** 由 (3) 和 Cauchy–Schwarz 不等式， $\delta\|y\|^2\le|L(y,y)|=|\langle y,Ay\rangle|\le\|y\|\,\|Ay\|$，故 $\|Ay\|\ge\delta\|y\|$。于是 $A$ 是单射。值域闭：若 $Ay_n\to z$，则 $(Ay_n)$ 作为收敛列必为 Cauchy 列。由 $\delta\|y_n-y_m\|\le\|A(y_n-y_m)\|$ 知 $(y_n)$ 是 Cauchy 列；$H$ 完备，设 $y_n\to y$，由 $A$ 连续得 $Ay=z$。若 $z\perp\operatorname{ran}A$，则 

> 续见 proofs/imp.fa-riesz-laxmilgram.4.md
