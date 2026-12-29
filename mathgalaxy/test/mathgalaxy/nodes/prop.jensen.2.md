# Jensen 公式　`prop.jensen`　·　续页（第 2 页）
[在星图里打开](../#n=prop.jensen)　·　第 1 页 [nodes/prop.jensen.md](./prop.jensen.md)

## 陈述（续）
设 $R>0$，$f$ 在闭圆盘 $|z| \le R$ 的一个邻域上全纯、$f(0) \ne 0$，零点为 $z_{1}, \ldots, z_{n}$（按重数计，$0 < |z_{j}| \le R$）。则

$$\log |f(0)| + \sum_{j=1}^{n} \log \frac{R}{|z_{j}|} = \frac{1}{2\pi}\int_{0}^{2\pi} \log |f(R e^{i\theta})|\,\mathrm{d}\theta.$$

边界零点对应的对数奇性按可积的反常积分理解，求和中其贡献为零。固定 $R$ 与 $|f(0)|$ 时，每个内部零点对平均值的贡献为正，且离原点越近贡献越大。

若 $f$ 在半径 $2R$ 的闭圆盘附近全纯，记 $M_f(2R)$ 为外圆上的最大模，$n(R)$ 为模长不超过 $R$ 的零点数（按重数计），则 $n(R)\log 2\le\log M_f(2R)-\log|f(0)|$。

> 续见 [nodes/prop.jensen.3.md](./prop.jensen.3.md)
