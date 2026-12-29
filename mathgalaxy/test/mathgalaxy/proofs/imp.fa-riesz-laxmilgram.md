# 用 Riesz 表示构造算子，由下界和正交分解证明满射
`imp.fa-riesz-laxmilgram` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.projection-subspace` 闭子空间的正交投影 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `def.hilbert-space` Hilbert 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 → `thm.lax-milgram` Lax–Milgram 定理

**存在与界。** 固定 $y$，$\varphi_y(x)=L(x,y)$ 对 $x$ 线性、$|\varphi_y(x)|\le M\|y\|\,\|x\|$，由有界线性映射的连续性知 $\varphi_y\in H^*$。由 Riesz 表示定理，存在唯一 $Ay$ 使 $L(x,y)=\langle x,Ay\rangle$，且 $\|Ay\|=\|\varphi_y\|\le M\|y\|$。

> 续见 proofs/imp.fa-riesz-laxmilgram.2.md
