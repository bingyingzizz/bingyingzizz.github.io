# 有限生成代数与行列式技巧
`imp.integral-closure-basic` · 推出 · strong 边 · 根 `../`

`def.integral-closure-in-ring` 环中的整闭包 + `def.finitely-generated-module` 有限生成模 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.integral-closure-basic` 整闭包与整性的传递性

若 $a_1,\ldots,a_r$ 各整于 $C$，各自首一方程将高次幂化为有限多个低次幂。于是 $D=C[a_1,\ldots,a_r]$ 是有限生成 $C$-模。反过来，若含 $1$ 的子代数 $D$ 作为 $C$-模由 $d_1,\ldots,d_n$ 生成，则对 $t\in D$ 可写 $td_i=\sum_j m_{ij}d_j$。矩阵 $tI-M$ 消去生成元列。若环境环为零环，结论直接成立。否则在交换含幺环上使用古典伴随矩阵恒等式（`prop.adjugate-identity` 的环上版本，此处不需要除法）。乘伴随矩阵知 $\det(tI-M)d_i=0$。生成元线性组合给出 $1$，故 $\det(tI-M)=0$；这是 $t$ 的首一方程（零环情形直接成立）。

> 续见 proofs/imp.integral-closure-basic.2.md
