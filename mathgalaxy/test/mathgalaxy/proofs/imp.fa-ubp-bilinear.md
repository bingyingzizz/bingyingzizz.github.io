# 共鸣定理 $\implies$ 分别连续双线性映射联合连续
`imp.fa-ubp-bilinear` · 推出 · strong 边 · 根 `../`

`thm.ubp` 共鸣定理 + `prop.operator-norm` 算子范数与最小有界常数 + `thm.linear-continuous-bounded` 连续 ⟺ 有界 + `def.bilinear-map` 双线性映射 → `thm.bilinear-jointly-continuous` 分别连续双线性映射联合连续

令 $T_x=B(x,\cdot)\in B(F,G)$。每个 $y\in F$ 都满足 $\sup_{\|x\|\le1}\|T_xy\|=\|B(\cdot,y)\|<\infty$。因 $F$ 完备，共鸣定理给出 $C=1+\sup_{\|x\|\le1}\|T_x\|<\infty$。将非零 $x$ 归一化即得 $\|B(x,y)\|\le C\|x\|\|y\|$，$x=0$ 时也成立。

在任意 $(x,y)$ 处，由双线性，
$$B(x+h,y+k)-B(x,y)=B(h,y)+B(x,k)+B(h,k).$$
差的范数至多为 $C(\|h\|\|y\|+\|x\|\|k\|+\|h\|\|k\|)$，当 $(h,k)\to(0,0)$ 时趋于零，故 $B$ 联合连续。

> $F$ 的完备性用于共鸣定理。对同一族算子，固定 $y$ 时的连续性给出逐点有界，固定 $x$ 时的连续性保证每个算子有界。
