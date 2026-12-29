# imp.real-unique · implication · draft translation

- **Strict preservation of order.** If $x<y$, density of $\mathbb{Q}$ gives $q,r$ such that $x<q<r<y$, so $f(x)\le q'<r'\le f(y)$.
- **Addition.** For rationals $p<x$ and $q<y$ we have $p+q<x+y$ and $p'+q'=(p+q)'\le f(x+y)$. Taking suprema over $p,q$ gives $f(x)+f(y)\le f(x+y)$. Conversely, take any rational $s<x+y$. Since $s-y<x$, density gives a rational $u$ such that $s-y<u<x$. Then $s-u$ is rational with $s-u<y$, so $s'=u'+(s-u)'\le f(x)+f(y)$. Taking the supremum over all $s<x+y$ gives $f(x+y)\le f(x)+f(y)$.
- **Multiplication.** First suppose $x,y>0$. Rationals $0<p<x$ and $0<q<y$ satisfy $pq<xy$ and $p'q'\le f(xy)$, so taking suprema gives $f(x)f(y)\le f(xy)$. Conversely, for rational $0<s<xy$ w

> continued in proofs/imp.real-unique.en.6.md
