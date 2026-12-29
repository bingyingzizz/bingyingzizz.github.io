# imp.gaussian-integral · implication · draft translation

**(d) Substitute the two half-line integral formulas.** Take $a=\pi(1+t^2)$ in `prop.gaussian-first-moment` and then use `prop.arctan-half-line-integral` to get
$$J^2=\int_0^\infty\frac{dt}{2\pi(1+t^2)}=\frac{1}{2\pi}\cdot\frac{\pi}{2}=\frac14.$$
Thus $J$ is finite and equals $1/2$.

**(e) Whole real line.** $\varphi(t)=-t$ on $[-N,0]$: $\int_{-N}^0g=\int_0^Ng$ (`prop.integration-substitution`). Hence $\int_{[-N,N]}g=2\int_0^Ng\to2J=1$ (apply the truncation formula to each half-line), i.e. $\int_{\mathbb R}e^{-\pi x^2}dx=1$. ∎

[Chinese original](./imp.gaussian-integral.md)
