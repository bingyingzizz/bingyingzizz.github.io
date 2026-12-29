# imp.fa-baire-pointwise · implication · draft translation

To show that the entire set of continuity points is also $G_\delta$, let $A_k$ be the union of all nonempty open sets satisfying $\operatorname{diam}f(U)\le1/k$, denoted $U$; that is, require every pair of points of the image to be at distance at most $1/k$. Each continuity point has an open neighborhood mapped into a ball of radius $1/(2k)$, so it belongs to every $A_k$. Conversely, a point belonging to all $A_k$ has open neighborhoods with arbitrarily small image diameter, so it is a continuity point. Thus $\operatorname{cont}(f)=\bigcap_k A_k$.

The errors at either end are controlled by the pointwise-limit estimate on $F_{n,k}$, while the middle term is controlled by continuity of $f_n$.

[Chinese original](./imp.fa-baire-pointwise.md)
