# 高阶导数公式　`thm.cauchy-higher-derivative`　·　续页（第 2 页）
[在星图里打开](../#n=thm.cauchy-higher-derivative)　·　第 1 页 [nodes/thm.cauchy-higher-derivative.md](./thm.cauchy-higher-derivative.md)

## 陈述（续）
全纯函数不但无穷次可微，而且每一阶导数都能用**同一个**边界积分写出来 —— 第 $n$ 阶导数的核为 $n!/(\zeta-z)^{n+1}$。

设 $\Omega$ 是有界区域。与 Cauchy 积分公式相同，要求 $f$ 在包含 $\overline{\Omega}$ 的开集上全纯，$\partial\Omega$ 为正向分段光滑简单闭曲线。则对 $n = 0, 1, 2, \cdots$ 与 $z \in \Omega$，

$$f^{(n)}(z) = \frac{n!}{2\pi i}\oint_{\partial\Omega} \frac{f(\zeta)}{(\zeta - z)^{n+1}}\,\mathrm{d}\zeta.$$

特别地，$f$ 在 $\Omega$ 上**无穷次可微**，且每一阶导数都全纯。

> 续见 [nodes/thm.cauchy-higher-derivative.3.md](./thm.cauchy-higher-derivative.3.md)
