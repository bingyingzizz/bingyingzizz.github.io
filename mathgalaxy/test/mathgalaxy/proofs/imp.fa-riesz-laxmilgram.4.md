# 用 Riesz 表示构造算子，由下界和正交分解证明满射
`imp.fa-riesz-laxmilgram` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.projection-subspace` 闭子空间的正交投影 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `def.hilbert-space` Hilbert 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 → `thm.lax-milgram` Lax–Milgram 定理

$\langle Az,z\rangle=0$，$L(z,z)=\langle z,Az\rangle=0$，强制性给 $z=0$。值域是闭的线性子空间，由闭子空间的正交分解知值域就是全空间，故 $A$ 是满射。在下界中取 $y=A^{-1}x$ 得 $\delta\|A^{-1}x\|\le\|x\|$，所以 $\|A^{-1}\|\le1/\delta$。$\blacksquare$

> 半双线性型的有界性给出表示算子。对角值的下界同时排除非零核和非零的值域正交补。
