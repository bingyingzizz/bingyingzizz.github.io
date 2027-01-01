# imp.fourier-transform-well-defined · implication · reviewed translation

The integrand is a product of continuous functions, hence measurable by `cor.continuous-measurable`. For real $\theta$, $\overline{\exp(i\theta)}=\exp(-i\theta)$ follows by taking conjugates term by term in the power series (`def.exp-function`). Thus $|\exp(i\theta)|^2=\exp(i\theta)\exp(-i\theta)=\exp(0)=1$. It follows that $|f(x)e^{-2\pi ix\xi}|=|f(x)|$, which is integrable by `lem.schwartz-integrable-bounded` (take $n=k=0$). The absolute value inequality for integrals now gives $|\hat f(\xi)|\le\|f\|_1$. ∎

[Chinese original](./imp.fourier-transform-well-defined.md)
