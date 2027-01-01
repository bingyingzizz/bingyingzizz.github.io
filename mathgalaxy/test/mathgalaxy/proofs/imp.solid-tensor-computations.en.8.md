# imp.solid-tensor-computations · implication · draft translation

- $a = \ell \ne p$: by $|\ell|_p=1$ and the unit criterion, $\ell \in \mathbb{Z}_p^{\times}$, so $T - \ell = -\ell(1 - \ell^{-1}T)$ is invertible in $\mathbb{Z}_p[[T]]$. Its inverse is $-\sum_{n\ge0}\ell^{-n-1}T^n$, as multiplying term by term verifies. Each output coefficient of multiplication by this inverse uses only finitely many input coefficients, so the inverse map is continuous and the cofiber is $0$, that is, $\mathbb{Z}_p \otimes^{L\blacksquare} \mathbb{Z}_\ell = 0$.
- $a = p$: the case of `prop.solid-padic-evaluation` with $p$-adic integer coefficients gives directly $\operatorname{cofib}(T - p) = \mathbb{Z}_p[[T]]/(T-p) = \mathbb{Z}_p$, that is, 

> continued in proofs/imp.solid-tensor-computations.en.9.md
