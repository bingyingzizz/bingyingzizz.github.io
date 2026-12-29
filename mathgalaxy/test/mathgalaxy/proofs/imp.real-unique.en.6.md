# imp.real-unique · implication · draft translation

e have $s/y<x$. By density choose a rational $u$ with $s/y<u<x$; then $v=s/u$ is rational and $v<y$, so $s'=u'v'\le f(x)f(y)$. Taking the supremum over all such $s$ gives $f(xy)\le f(x)f(y)$. All other signs reduce to this case by $f(-x)=-f(x)$ (from additivity) and $f(0)=0$.
- **Surjectivity.** Given $y\in K'$, set $x=\sup\{q\in\mathbb{Q}:q'<y\}\in K$, using the Archimedean property in $K'$ and completeness in $K$. Then $f(x)=y$: for any rational $p<x$, the definition of the supremum gives $q>p$ with $q'<y$, hence $p'<y$. Conversely, if $p'<y$, density of the rationals in the target gives $p'<q'<y$, so $p<q\le x$. The two lower cuts thus coincide; taking suprema gives the desired equality.
- The map $f$ is an order-p

> continued in proofs/imp.real-unique.en.7.md
