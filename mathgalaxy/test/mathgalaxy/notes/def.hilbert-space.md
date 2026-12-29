# Hilbert 空间　`def.hilbert-space`　·　说明
根 `../`

保留内积诱导的范数，忘掉内积，就得到 `def.banach-space`。

典型例子是 $L^2(\Omega,\mu)$ 和 $\ell^2(I)$。有限维内积空间自动完备。

内积第一变量线性时，Riesz 对应 $y\mapsto\langle\cdot,y\rangle$ 把向量送到连续线性泛函。若改取第二变量线性，应改用 $y\mapsto\langle y,\cdot\rangle$。两种约定下该对应在复空间上都是共轭线性等距满射。

与对偶空间线性等距同构不足以刻画 Hilbert 空间。例如实空间 $\ell^\infty_2\oplus_2\ell^1_2$ 的范数为 $\|(x,y)\|=(\|x\|_\infty^2+\|y\|_1^2)^{1/2}$。交换两个分量便得到该空间到其对偶的线性等距满射。但取第一分量的两个坐标向量，它们的和与差的范数都为一，平行四边形恒等式两边分别为 $2$ 和 $4$。
