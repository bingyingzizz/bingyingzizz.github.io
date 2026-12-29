# 在 $\sqrt x$ 处切开，分别估计两个余项积分
`imp.pnt-lemma4` · 推出 · strong 边 · 根 `../`

`lem.abel-theta-pi` θ 与 π 的 Abel 变换 → `lem.theta-pi-equivalence` θ~x 与 π~x/log x 等价

$$\theta(x)=\pi(x)\log x-\int_{2}^{x}\frac{t(1+o(1))/\log t}{t}\,\mathrm{d}t=x(1+o(1))-\int_{2}^{x}\frac{1+o(1)}{\log t}\,\mathrm{d}t=x(1+o(1)),$$

因为 $\pi(t)\sim t/\log t$ 使 $\pi(t)=O(t/\log t)$，被积函数是 $O(1/\log t)$，而 $\int_{2}^{x}\mathrm{d}t/\log t\le\sqrt{x}/\log2+x/\log\sqrt{x}=\sqrt{x}/\log2+2x/\log x=o(x)$（同样在 $\sqrt{x}$ 处切开）。两个方向合起来即得等价。∎
