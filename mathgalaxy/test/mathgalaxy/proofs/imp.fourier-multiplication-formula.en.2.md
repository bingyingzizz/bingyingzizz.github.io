# imp.fourier-multiplication-formula · implication · draft translation

Let $H(x,y)=f(x)g(y)e^{-2\pi ixy}$. It is a product of continuous functions and hence measurable on $\mathbb R^2$ (`cor.continuous-measurable`). The complex exponential has modulus one: for real $\theta$, $\overline{\exp(i\theta)}=\exp(-i\theta)$ (conjugate the power series for `def.exp-function` term by term), $|\exp(i\theta)|^2=\exp(i\theta)\exp(-i\theta)=\exp0=1$. Thus $|H(x,y)|=|f(x)||g(y)|$, and by `thm.tonelli`, $\iint|H|=\|f\|_1\|g\|_1<\infty$ (`lem.schwartz-integrable-bounded`), so $H\in L^1(\mathbb R^2)$. Apply Fubini separately to real and imaginary parts:


> continued in proofs/imp.fourier-multiplication-formula.en.3.md
