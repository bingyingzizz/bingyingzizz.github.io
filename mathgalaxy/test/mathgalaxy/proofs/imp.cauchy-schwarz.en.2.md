# imp.cauchy-schwarz · implication · reviewed translation

If $v = 0$, both sides are $0$, and $u, v$ are linearly dependent. Suppose $v \ne 0$. The inner product is linear in its first argument and conjugate linear in its second, so for $t \in K$,
$$0 \le \|u - t v\|^{2} = \|u\|^{2} - \bar{t}\,\langle u, v\rangle - t\,\overline{\langle u, v\rangle} + |t|^{2}\|v\|^{2}.$$
Take $t := \dfrac{\langle u, v \rangle}{\|v\|^{2}}$. The last three terms are respectively $-\dfrac{|\langle u,v\rangle|^{2}}{\|v\|^{2}}$, $-\dfrac{|\langle u,v\rangle|^{2}}{\|v\|^{2}}$ and $+\dfrac{|\langle u,v\rangle|^{2}}{\|v\|^{2}}$, so
$$0 \le \|u - tv\|^{2} = \|u\|^{2} - \frac{|\langle u, v\rangle|^{2}}{\|v\|^{2}},$$
that is, $|\langle u, v\rangle| \le \|u\|\,\|v\|$.

> continued in proofs/imp.cauchy-schwarz.en.3.md
