# imp.schwartz-closed-translation-dilation-modulation · implication · draft translation

**(3) Modulation.** Set $m(x)=e^{-2\pi ihx}$. By `prop.exp-properties` ($\exp'=\exp$, chain rule along a real parameter), $m'=-2\pi ih\,m$. For real $\theta$, $\overline{\exp(i\theta)}=\exp(-i\theta)$ (conjugate the power series in `def.exp-function` termwise), so $|m|^2=\exp(i\theta)\exp(-i\theta)=\exp0=1$, i.e. $|m|=1$. By induction via the product rule,
$$(mf)^{(n)}=\sum_{j=0}^n\binom nj(-2\pi ih)^{n-j}\,m\,f^{(j)},$$
Hence $|x|^k|(mf)^{(n)}(x)|\le\sum_{j=0}^n\binom nj(2\pi|h|)^{n-j}p_{j,k}(f)<\infty$. ∎

[Chinese original](./imp.schwartz-closed-translation-dilation-modulation.md)
