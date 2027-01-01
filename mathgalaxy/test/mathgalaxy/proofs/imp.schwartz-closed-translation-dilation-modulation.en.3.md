# imp.schwartz-closed-translation-dilation-modulation · implication · reviewed translation

**(3) Modulation.** Set $m(x)=e^{-2\pi ihx}$. By `prop.exp-properties` (using $\exp'=\exp$ and the chain rule along the real parameter), $m'=-2\pi ih\,m$. For real $\theta$ one has $\overline{\exp(i\theta)}=\exp(-i\theta)$ by termwise conjugation of the series in `def.exp-function`. Thus $|m|^2=\exp(i\theta)\exp(-i\theta)=\exp0=1$, so $|m|=1$. Induction by the product rule gives
$$(mf)^{(n)}=\sum_{j=0}^n\binom nj(-2\pi ih)^{n-j}\,m\,f^{(j)},$$
It follows that $|x|^k|(mf)^{(n)}(x)|\le\sum_{j=0}^n\binom nj(2\pi|h|)^{n-j}p_{j,k}(f)<\infty$. ∎

[Chinese original](./imp.schwartz-closed-translation-dilation-modulation.md)
