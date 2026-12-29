# imp.regular-value-manifold · implication · draft translation

**Slice charts.** Let $p\in S$. Since $c$ is a regular value, $\mathrm dF_p$ is surjective. By `prop.immersion-local-form` choose near $p$ a chart $(U,x)$ and a chart near $c$ such that the local expression of $F$ is $(x^1,\ldots,x^n)\mapsto(x^1,\ldots,x^m)$. Translate the first $m$ coordinates of both source and target by the same amount so the coordinates of $c$ are zero. Then
$$S\cap U=\{q\in U:x^1(q)=\cdots=x^m(q)=0\}.$$
Reorder the coordinates as $(x^{m+1},\ldots,x^n,x^1,\ldots,x^m)$ to get a slice chart of $S$. Since $p$ was arbitrary, $S$ is an embedded submanifold of dimension $n-m$.

> continued in proofs/imp.regular-value-manifold.en.3.md
