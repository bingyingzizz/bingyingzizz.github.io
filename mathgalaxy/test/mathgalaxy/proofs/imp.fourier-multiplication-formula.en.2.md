# imp.fourier-multiplication-formula · implication · reviewed translation

Set $H(x,y)=f(x)g(y)e^{-2\pi ixy}$. This is a product of continuous functions, so it is measurable on $\mathbb R^2$ by `cor.continuous-measurable`. The complex exponential has modulus one: for a real number $\theta$, $\overline{\exp(i\theta)}=\exp(-i\theta)$ follows by taking complex conjugates termwise in the power series in `def.exp-function`, and $|\exp(i\theta)|^2=\exp(i\theta)\exp(-i\theta)=\exp0=1$. Hence $|H(x,y)|=|f(x)||g(y)|$. By `thm.tonelli`, $\iint|H|=\|f\|_1\|g\|_1<\infty$, using `lem.schwartz-integrable-bounded`, and therefore $H\in L^1(\mathbb R^2)$. Apply the Fubini theorem to the real and imaginary parts separately:


> continued in proofs/imp.fourier-multiplication-formula.en.3.md
