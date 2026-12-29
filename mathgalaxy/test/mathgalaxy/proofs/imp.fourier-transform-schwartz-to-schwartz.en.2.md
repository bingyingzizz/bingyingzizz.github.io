# imp.fourier-transform-schwartz-to-schwartz · implication · draft translation

**(a) Smoothness of $\hat f$.** Induct on $l$ to show that $\hat f$ is $l$ times differentiable and $\bigl(\frac d{d\xi}\bigr)^l\hat f=\widehat{h_l}$. For $l=0$, $h_0=f$, the two sides coincide. If true for $l$, apply rule 5 of `prop.fourier-transform-rules` to $h_l\in\mathcal S$: $\widehat{h_l}$ is differentiable with derivative $\widehat{-2\pi ix\,h_l}=\widehat{h_{l+1}}$. Hence $\hat f\in C^\infty(\mathbb R;\mathbb C)$.

> continued in proofs/imp.fourier-transform-schwartz-to-schwartz.en.3.md
