# 在圆心处参数化 Cauchy 积分公式
`imp.holomorphic-mean-value` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 → `prop.holomorphic-mean-value` 全纯函数的平均值公式

$f$ 在包含闭圆盘 $\overline{B(z_0,r)}$ 的开集上全纯。对圆心用 Cauchy 积分公式，积分路径取正向圆周 $\zeta=z_0+re^{i\theta}$，$0\le\theta\le2\pi$，此时 $\mathrm d\zeta=ire^{i\theta}\,\mathrm d\theta$，故
$$f(z_0)=\frac1{2\pi i}\int_0^{2\pi}\frac{f(z_0+re^{i\theta})}{re^{i\theta}}\,ire^{i\theta}\,\mathrm d\theta=\frac1{2\pi}\int_0^{2\pi}f(z_0+re^{i\theta})\,\mathrm d\theta.$$
