# 有限域乘法群的循环性与生成元计数
`imp.nt-primitive-root` · 推出 · strong 边 · 根 `../`

`thm.finite-multiplicative-subgroup-cyclic` 域的乘法群的有限子群是循环群 + `prop.zmodn-field` 剩余类环的域判据 + `prop.order-of-power` 幂的阶与循环群的生成元 → `thm.primitive-root-exists` 模素数有原根

设 $p$ 为素数。由 `prop.zmodn-field`，$F=\mathbb F_p=\mathbb Z/p\mathbb Z$ 是域。它的非零元素构成乘法群 $G=F^\times$，共有 $p-1$ 个元素。由 `thm.finite-multiplicative-subgroup-cyclic`，取有限子群 $G=F^\times$ 即知 $G$ 循环。这个一般定理的证明使用根数上界和 `prop.cyclic-by-power-count`，按阶计数的过程在那里已经给出。

取 $G$ 的一个生成元 $g$，其阶为 $p-1$，即模 $p$ 的原根。由 `prop.order-of-power`，有限循环群的生成元数为 $\varphi(p-1)$。$p=2$ 时同样适用，因为 $\varphi(1)=1$。
