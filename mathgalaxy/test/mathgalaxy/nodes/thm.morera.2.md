# Morera 定理　`thm.morera`　·　续页（第 2 页）
[在星图里打开](../#n=thm.morera)　·　第 1 页 [nodes/thm.morera.md](./thm.morera.md)

## 陈述（续）
Morera 定理从闭三角形上的积分条件推出全纯性，给出 Cauchy 定理的一个逆命题。

设 $\Omega \subset \mathbb{C}$ 是**开集**（不需要连通 —— 全纯性逐点检验，在每点的小圆盘上做 Morera 即可），$f: \Omega \to \mathbb{C}$ **连续**。若对每个闭三角形 $T \subset \Omega$ 都有

$$\oint_{\partial T} f(\zeta)\,\mathrm{d}\zeta = 0,$$

则 $f$ 在 $\Omega$ 上全纯；并且 $f'$ 也全纯，$f$ 在每点都有 Taylor 展开。

三角形条件可换成以下任一条件：对开集内每个边平行于坐标轴的闭矩形，边界积分为零；或对开集内每个闭圆盘，沿其圆周的积分为零。

> 续见 [nodes/thm.morera.3.md](./thm.morera.3.md)
