# Cauchy 积分公式　`thm.cauchy-integral-formula`　·　续页（第 2 页）
[在星图里打开](../#n=thm.cauchy-integral-formula)　·　第 1 页 [nodes/thm.cauchy-integral-formula.md](./thm.cauchy-integral-formula.md)

## 陈述（续）
全纯函数在内部一点的值可由边界上的函数值通过围道积分恢复。

**(1)** 设 $\Omega$ 是有界区域，边界 $\partial\Omega$ 是分段光滑的简单闭曲线、取正向，$f$ 在包含 $\overline{\Omega}$ 的开集上全纯。则对任意 $z \in \Omega$，

$$f(z) = \frac{1}{2\pi i}\oint_{\partial\Omega} \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

**(2)** 设 $U \subseteq \mathbb{C}$ 是**单连通**区域，$f$ 在 $U$ 上全纯，$\gamma$ 是 $U$ 内分段光滑的闭曲线（不必简单），$z\in U\setminus\gamma$。则

$$\operatorname{Ind}(\gamma, z)\,f(z) = \frac{1}{2\pi i}\oint_\gamma \frac{f(\zeta)}{\zeta - z}\,\mathrm{d}\zeta.$$

> 续见 [nodes/thm.cauchy-integral-formula.3.md](./thm.cauchy-integral-formula.3.md)
