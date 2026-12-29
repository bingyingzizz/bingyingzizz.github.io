# imp.pnt-lemma4 · implication · draft translation

lem.abel-theta-pi ⇒ lem.theta-pi-equivalence

Split at $\sqrt x$ and estimate the two remainder integrals separately

Suppose $\theta(x)\sim x$. The second identity in `lem.abel-theta-pi` gives

$$\pi(x)=\frac{x(1+o(1))}{\log x}+\int_{2}^{x}\frac{t(1+o(1))}{t\log^{2}t}\,\mathrm{d}t=\frac{x}{\log x}(1+o(1)),$$

where the integral is $o(x/\log x)$. Indeed $\theta(t)\sim t$ makes $\theta(t)/t$ bounded on $[2,\infty)$, so the integrand is $O(1/\log^{2}t)$. Splitting at $\sqrt{x}$ gives $\int_{2}^{\sqrt{x}}\mathrm{d}t/\log^{2}t\le\sqrt{x}/\log^{2}2$ and $\int_{\sqrt{x}}^{x}\mathrm{d}t/\log^{2}t\le x/\log^{2}\sqrt{x}=4x/\log^{2}x$. Thus the whole integral is $O(x/\log^{2}x)=o(x/\log x)$.

> continued in proofs/imp.pnt-lemma4.en.2.md
