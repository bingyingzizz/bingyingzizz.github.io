# imp.dirichlet-orthogonality-translation · implication (derived) · draft translation

def.dirichlet-character + prop.dirichlet-multiplicative + prop.zmodn-units ⇒ cor.dirichlet-orthogonality

Rearrange the sum over a period by multiplying by a unit

Write $\lambda(a)=\chi(a)\overline{\psi(a)}$ and $S=\sum_{a=1}^n\lambda(a)$. The function depends only on the residue class of $a$ modulo $n$ and, by `prop.dirichlet-multiplicative`, satisfies $\lambda(ab)=\lambda(a)\lambda(b)$.

If $\chi=\psi$, then whenever $a$ and $n$ are coprime we have $\lambda(a)=|\chi(a)|^2=1$; all other summands vanish. By `prop.zmodn-units` there are exactly $\varphi(n)$ nonzero terms, so $S=\varphi(n)$.

> continued in proofs/imp.dirichlet-orthogonality-translation.en.2.md
