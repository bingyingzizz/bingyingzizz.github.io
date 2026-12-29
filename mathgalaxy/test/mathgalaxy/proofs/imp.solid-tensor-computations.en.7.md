# imp.solid-tensor-computations · implication · draft translation

- $a = \ell \ne p$: By $|\ell|_p=1$ and the unit criterion, $\ell \in \mathbb{Z}_p^{\times}$, so $T - \ell = -\ell(1 - \ell^{-1}T)$ is invertible in $\mathbb{Z}_p[[T]]$. Its inverse is $-\sum_{n\ge0}\ell^{-n-1}T^n$, verified by coefficientwise multiplication. Each output coefficient of multiplication by the inverse uses only finitely many input coefficients, hence the inverse map is continuous. The cofiber is $0$, giving $\mathbb{Z}_p \otimes^{L\blacksquare} \mathbb{Z}_\ell = 0$.
- $a = p$: Apply the case of `prop.solid-padic-evaluation` with $p$-adic integer coefficients directly to get $\operatorname{cofib}(T - p) = \mathbb{Z}_p[[T]]/(T-p) = \mathbb{Z}_p$, that is 

> continued in proofs/imp.solid-tensor-computations.en.8.md
