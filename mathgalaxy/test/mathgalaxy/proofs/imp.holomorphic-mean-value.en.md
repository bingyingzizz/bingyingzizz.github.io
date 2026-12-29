# imp.holomorphic-mean-value · implication · draft translation

thm.cauchy-integral-formula ⇒ prop.holomorphic-mean-value

Parametrize Cauchy's integral formula at the center of the disk

The function $f$ is holomorphic in an open set containing the closed disk $\overline{B(z_0,r)}$. Apply Cauchy's integral formula at its center, taking the positively oriented circle $\zeta=z_0+re^{i\theta}$ with $0\le\theta\le2\pi$. Then $\mathrm d\zeta=ire^{i\theta}\,\mathrm d\theta$, so
$$f(z_0)=\frac1{2\pi i}\int_0^{2\pi}\frac{f(z_0+re^{i\theta})}{re^{i\theta}}\,ire^{i\theta}\,\mathrm d\theta=\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{i\theta})\,\mathrm d\theta.$$

[Chinese original](./imp.holomorphic-mean-value.md)
