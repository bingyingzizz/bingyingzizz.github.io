# imp.wellorder-comparison · implication · draft translation

**Part 1.** Suppose $f,g:V\to W$ are both order isomorphisms and $f\ne g$. By well-ordering, take the least $v\in V$ with $f(v)\ne g(v)$. An order isomorphism maps $V_{<v}$ onto all elements preceding $f(v)$, so $f[V_{<v}]=W_{<f(v)}$, and likewise $g[V_{<v}]=W_{<g(v)}$. Since $f$ and $g$ agree on $V_{<v}$, we get $W_{<f(v)}=W_{<g(v)}$. By totality, assume without loss of generality $f(v)\sqsubset g(v)$; then $f(v)\in W_{<g(v)}=W_{<f(v)}$, contradicting irreflexivity of the strict order. Taking $W=V$, the identity map is the unique order isomorphism.

> continued in proofs/imp.wellorder-comparison.en.3.md
