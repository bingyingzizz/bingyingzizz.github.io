# imp.algebraic-closure-unique · implication · reviewed translation

If $M\ne E$, choose $a\in E\setminus M$. It is algebraic over $K$ and hence over $M$. By `prop.algebraic-minimal-polynomial` its minimal polynomial over $M$ is irreducible. Transport the coefficients of this polynomial via $\sigma$ to the image field. By `def.algebraically-closed` the resulting polynomial has a root in $\Omega$. Sending $a$ to that root, we can use `lem.isomorphism-extension` to extend $\sigma$ to $M(a)$, a contradiction. Thus $M=E$.

> continued in proofs/imp.algebraic-closure-unique.en.3.md
