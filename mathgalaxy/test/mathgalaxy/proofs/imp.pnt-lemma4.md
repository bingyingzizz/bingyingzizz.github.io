# 在 $\sqrt x$ 处切开，分别估计两个余项积分
`imp.pnt-lemma4` · 推出 · strong 边 · 根 `../`

`lem.abel-theta-pi` θ 与 π 的 Abel 变换 → `lem.theta-pi-equivalence` θ~x 与 π~x/log x 等价

设 $\theta(x)\sim x$。由 `lem.abel-theta-pi` 第二式，

$$\pi(x)=\frac{x(1+o(1))}{\log x}+\int_{2}^{x}\frac{t(1+o(1))}{t\log^{2}t}\,\mathrm{d}t=\frac{x}{\log x}(1+o(1)),$$

其中积分项是 $o(x/\log x)$：$\theta(t)\sim t$ 使 $\theta(t)/t$ 在 $[2,\infty)$ 上有界，被积函数是 $O(1/\log^{2}t)$；在 $\sqrt{x}$ 处切开，$\int_{2}^{\sqrt{x}}\mathrm{d}t/\log^{2}t\le\sqrt{x}/\log^{2}2$，$\int_{\sqrt{x}}^{x}\mathrm{d}t/\log^{2}t\le x/\log^{2}\sqrt{x}=4x/\log^{2}x$，所以整个积分是 $O(x/\log^{2}x)=o(x/\log x)$。

反向设 $\pi(x)\sim x/\log x$。由第一式，

> 续见 proofs/imp.pnt-lemma4.2.md
