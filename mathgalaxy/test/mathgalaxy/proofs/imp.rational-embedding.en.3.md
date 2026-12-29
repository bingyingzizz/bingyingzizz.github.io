# imp.rational-embedding · implication · draft translation

**Fractions.** Since $\mathbb Z$ is an integral domain, equality and the operations on fractions in `def.rat` are exactly those in $\operatorname{Frac}(\mathbb Z)$. By `prop.fraction-field-universal`, the map $j$ extends uniquely by the formula $\iota_K(a/b)=j(a)j(b)^{-1}$, and $\iota_K$ is injective. Any unital ring homomorphism $\mathbb Q\to K$ restricts on $\mathbb Z$ to $j$ and hence equals $\iota_K$.

**Order.** Suppose $q<r$ and write $r-q$ as $a/b$ with $b>0$. Then $a>0$, so $\iota_K(r)-\iota_K(q)=j(a)j(b)^{-1}>0$. Conversely, if $\iota_K(q)<\iota_K(r)$, the inequality $r\le q$ would give $\iota_K(r)\le\iota_K(q)$, a contradiction. Hence $q<r$.

> continued in proofs/imp.rational-embedding.en.4.md
