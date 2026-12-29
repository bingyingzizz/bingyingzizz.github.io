# 用 Riesz 表示构造算子，由下界和正交分解证明满射
`imp.fa-riesz-laxmilgram` · 推出 · strong 边 · 根 `../`

`thm.riesz-hilbert` Riesz 表示定理（Hilbert 空间） + `thm.projection-subspace` 闭子空间的正交投影 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `def.hilbert-space` Hilbert 空间 + `prop.operator-norm` 算子范数与最小有界常数 + `prop.cauchy-subsequence-limit` Cauchy 列的子列极限 → `thm.lax-milgram` Lax–Milgram 定理

**$A$ 线性。** $L(x,ay+by')=\bar aL(x,y)+\bar bL(x,y')$（$L$ 对第二变元共轭线性）$=\bar a\langle x,Ay\rangle+\bar b\langle x,Ay'\rangle=\langle x,aAy+bAy'\rangle$（内积对第二变元共轭线性）。由唯一性 $A(ay+by')=aAy+bAy'$。两处共轭相消。由算子范数的定义，$\|A\|\le M$。

> 续见 proofs/imp.fa-riesz-laxmilgram.3.md
