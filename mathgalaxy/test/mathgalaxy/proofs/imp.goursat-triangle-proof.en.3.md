# imp.goursat-triangle-proof · implication · draft translation

$$f(z)=f(z_0)+f'(z_0)(z-z_0)+\rho(z),\qquad |\rho(z)|\le\varepsilon\,|z-z_0|.$$

The linear function $f(z_0)+f'(z_0)(z-z_0)$ has primitive $f(z_0)(z-z_0)+f^\prime(z_0)(z-z_0)^2/2$. Parametrize each edge and apply `thm.ftc-riemann-part2` to the real and imaginary parts separately; endpoint values cancel along the closed path, hence

$$\eta_n=\oint_{\partial T^{(n)}}\rho(z)\,\mathrm{d}z.$$

On $\partial T^{(n)}$, $|z-z_0|\le \operatorname{diam}T^{(n)}=2^{-n}\operatorname{diam}T$ and the perimeter is $\le 2^{-n}\operatorname{perim}T$. Thus for sufficiently large indices, the length estimate of `prop.contour-sum-estimate` gives

> continued in proofs/imp.goursat-triangle-proof.en.4.md
