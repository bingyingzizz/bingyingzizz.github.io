# imp.cyclotomic-reduction-roots · implication · draft translation

Reducing the identity with integer coefficients in `lem.cyclotomic-factorization` gives $X^n-1=\prod_{d\mid n}\overline{\Phi_d}$. Since the left side has no repeated roots, no two different factors can have a common root. If $a$ is a root of $\overline{\Phi_n}$, then $a^n=1$, so $a\ne0$, and by `prop.cyclic-model` its order $d$ divides $n$. If $d<n$, applying the same factorization to $X^d-1$ shows that $a$ is also a root of some $\overline{\Phi_e}$ with $e\mid d$, contradicting the absence of common roots. Conversely, an element of order $n$, say $a$, is a root of some $\overline{\Phi_d}$ with $d\mid n$. This polynomial divides $X^d-1$, so $a^d=1$. Hence $n\mid d$, and necessarily $d=n$.

> continued in proofs/imp.cyclotomic-reduction-roots.en.3.md
