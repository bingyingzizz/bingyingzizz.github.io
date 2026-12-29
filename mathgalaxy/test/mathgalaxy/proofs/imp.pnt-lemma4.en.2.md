# imp.pnt-lemma4 · implication · draft translation

Conversely suppose $\pi(x)\sim x/\log x$. By the first identity,

$$\theta(x)=\pi(x)\log x-\int_{2}^{x}\frac{t(1+o(1))/\log t}{t}\,\mathrm{d}t=x(1+o(1))-\int_{2}^{x}\frac{1+o(1)}{\log t}\,\mathrm{d}t=x(1+o(1)),$$

since $\pi(t)\sim t/\log t$ implies $\pi(t)=O(t/\log t)$. The integrand is $O(1/\log t)$ and $\int_{2}^{x}\mathrm{d}t/\log t\le\sqrt{x}/\log2+x/\log\sqrt{x}=\sqrt{x}/\log2+2x/\log x=o(x)$ by again splitting at $\sqrt{x}$. This proves both directions. ∎

[Chinese original](./imp.pnt-lemma4.md)
