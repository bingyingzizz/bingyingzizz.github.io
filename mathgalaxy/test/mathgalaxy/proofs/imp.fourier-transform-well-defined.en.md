# imp.fourier-transform-well-defined · implication · draft translation

lem.schwartz-integrable-bounded + def.exp-function + prop.exp-properties + prop.integral-abs-ineq + cor.continuous-measurable ⇒ prop.fourier-transform-well-defined

Use $|e^{i\theta}|=1$ and $f\in L^1$

The integrand is the product of continuous functions and hence measurable (`cor.continuous-measurable`). For real $\theta$, $\overline{\exp(i\theta)}=\exp(-i\theta)$ (conjugate the power series term by term, `def.exp-function`), so $|\exp(i\theta)|^2=\exp(i\theta)\exp(-i\theta)=\exp(0)=1$. Thus $|f(x)e^{-2\pi ix\xi}|=|f(x)|$, which is integrable by `lem.schwartz-integrable-bounded` ($n=k=0$). The absolute-value inequality for integrals gives $|\hat f(\xi)|\le\|f\|_1$. ∎

[Chinese original](./imp.fourier-transform-well-defined.md)
