# imp.higher-derivative · implication · draft translation

$$\frac{G_{k}(z+h)-G_{k}(z)}{h} = \oint_{\partial\Omega}\varphi(\zeta)\,\frac{u^{k}-v^{k}}{h\,u^{k}v^{k}}\,\mathrm{d}\zeta = \oint_{\partial\Omega}\varphi(\zeta)\sum_{j=0}^{k-1}\frac{1}{u^{\,k-j}\,v^{\,j+1}}\,\mathrm{d}\zeta .$$
As $h\to0$, $v\to u$ holds uniformly in $\zeta\in\partial\Omega$; each term converges uniformly to $u^{-(k+1)}$ (each factor in the denominator has modulus at least $\delta/2$, so the modulus of their product is at least $(\delta/2)^{k+1}$). Since $\varphi$ is bounded and $\partial\Omega$ has finite length, the integral converges to $k\oint\varphi(\zeta)(\zeta-z)^{-(k+1)}\mathrm{d}\zeta = kG_{k+1}(z)$.

> continued in proofs/imp.higher-derivative.en.6.md
