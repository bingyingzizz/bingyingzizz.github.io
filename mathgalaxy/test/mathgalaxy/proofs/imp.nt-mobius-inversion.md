# 反演：交换求和次序，内层只剩 $n/m=1$
`imp.nt-mobius-inversion` · 推出 · strong 边 · 根 `../`

`def.dirichlet-convolution` Dirichlet 卷积 + `thm.mu-sum` Möbius 和的恒等式 + `prop.dirichlet-convolution-laws` Dirichlet 卷积的运算律与积性 → `thm.mobius-inversion` Möbius 反演

用 `def.dirichlet-convolution` 的记号，左式为 $g=\mathbf1*f$，右式为 $f=\mu*g$。由 `prop.dirichlet-convolution-laws` 的结合律及 `thm.mu-sum`，分别与 $\mathbf1$、$\mu$ 卷积的两种运算互逆。下面逐项核对。

设 $g(n) = \sum_{d \mid n} f(d)$ 对一切 $n$。要证 $f(n) = \sum_{d\mid n}\mu(d)g(n/d)$。

代进去：

$$\sum_{d\mid n}\mu(d)\,g\!\left(\frac{n}{d}\right) = \sum_{d\mid n}\mu(d)\sum_{e \mid (n/d)} f(e) .$$

将 $e$ 改记为 $m$。条件等价于 $dm\mid n$，交换有限求和的次序得

$$= \sum_{m \mid n} f(m)\sum_{d \mid (n/m)}\mu(d) .$$

内层由 $\sum_{d\mid t}\mu(d) = [t = 1]$ 只在 $t = n/m = 1$ 时为 $1$，其余为 $0$。故整个和为 $f(n)$。

> 续见 proofs/imp.nt-mobius-inversion.2.md
