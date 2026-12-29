# imp.fourier-transform-schwartz-to-schwartz · implication · draft translation

prop.schwartz-pointwise-algebra + prop.fourier-transform-rules + prop.schwartz-closed-derivative-x + prop.fourier-transform-well-defined + lem.schwartz-integrable-bounded ⇒ thm.fourier-transform-schwartz-to-schwartz

Apply rules 4 and 5 inductively, then use the L^1 norm bound

Let $f\in\mathcal S(\mathbb R)$. By `prop.schwartz-closed-derivative-x` and induction, $\mathcal S(\mathbb R)$ is closed under $\frac d{dx}$ and multiplication by $x$; by `prop.schwartz-pointwise-algebra` it is also closed under scalar multiplication. Hence for $l\ge0$, $h_l(x)=(-2\pi i)^l\,x^lf(x)\in\mathcal S(\mathbb R)$, and each derivative of it also belongs to $\mathcal S(\mathbb R)$.

> continued in proofs/imp.fourier-transform-schwartz-to-schwartz.en.2.md
