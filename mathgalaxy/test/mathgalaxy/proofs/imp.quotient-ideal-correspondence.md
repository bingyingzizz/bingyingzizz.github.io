# 由投影的满性验证取像与取原像互逆
`imp.quotient-ideal-correspondence` · 推出 · strong 边 · 根 `../`

`prop.quotient-ring-construction` 商环的运算与自然投影 + `def.ideal` 理想 + `def.preimage` 像与原像 + `def.order-iso` 序同构 + `def.order-preserving` 保序映射 → `prop.quotient-ideal-correspondence` 商环的理想对应

由 `prop.quotient-ring-construction`，商映射 $\pi$ 保加法和乘法。因此像 $\pi(J)$ 与原像 $\pi^{-1}(H)$ 均含零且对差封闭，因而由 $-x=0-x$ 和 $x+y=x-(-y)$ 可知二者都是加法子群。若 $x\in\pi^{-1}(H)$、$a\in A$，则 $\pi(ax)=\pi(a)\pi(x)$ 和 $\pi(xa)=\pi(x)\pi(a)$ 都在 $H$ 中，所以原像是双边理想。它含 $I$，因为 $I$ 的每个元素都映到零。对 $j\in J$ 和 $\bar a\in A/I$，由满性取 $a\in A$ 使 $\pi(a)=\bar a$，于是 $\bar a\pi(j)=\pi(aj)$、$\pi(j)\bar a=\pi(ja)$ 都在 $\pi(J)$ 中。故这两个映射都良定义。扩大集

> 续见 proofs/imp.quotient-ideal-correspondence.2.md
