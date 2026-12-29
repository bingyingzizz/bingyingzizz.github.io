# imp.replacement-forms · implication · draft translation

In each extension of a formula below, take $u,v,z$ to be fresh variables and use $u,v$ as additional parameters. The same two lemmas ensure that the truth value of the original formula is unchanged.

**Derive the other axioms from $\mathsf P$.** The domain is nonempty; choose $a\in M$. For the formula $\neg(x=x)$, apply $\mathsf P$. The image is empty, yielding $\mathsf E$.

Given $\chi(x,p)$, take a variable $y$ not occurring in it, and let $\psi$ be $x=y\wedge\chi(x,p)$. Then $\psi(d,b)$ holds exactly when $b=d$ and $\chi(d)$, so every $d$ has at most one corresponding $b$, and $\psi[a]=\{d\in a_E:\chi(d)\}$. For $\psi$, applying $\mathsf P$ gives $\mathsf S$.

> continued in proofs/imp.replacement-forms.en.6.md
