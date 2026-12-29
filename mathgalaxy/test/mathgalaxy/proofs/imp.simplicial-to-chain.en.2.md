# imp.simplicial-to-chain · implication · draft translation

When $n=1$, $d_0=0$ already gives the conclusion. Suppose $n\ge2$. Expand using bilinearity of composition in `def.additive-category`:
$$d_{n-1}d_{n} = \sum_{j=0}^{n-1}\sum_{i=0}^{n} (-1)^{i+j} d^{n-1}_{j} d^{n}_{i}.$$
Suppose $i\le j$. From $0,\ldots,n$, first deleting $i$ and then the position $j$ of the remaining sequence gives the same order-preserving injection as first deleting $j+1$ and then the position $i$. By `def.simplicial`, a simplicial object is a contravariant functor, so $d^{n-1}_{j} d^{n}_{i} = d^{n-1}_{i} d^{n}_{j+1}$. Partition the index set $\{(i,j) : 0\le j\le n-1,\ 0\le i\le n\}$ into $\{i\le j\}$ and $\{i>j\}$: $(i,j)\mapsto(j+1,i)$ is a bijection from the former to the la

> continued in proofs/imp.simplicial-to-chain.en.3.md
