# imp.simplex-chain-contraction · implication · draft translation

By `def.chain-group`, it suffices to specify homomorphisms on simplices. Let $h(1)=[v]$. For a simplex $\sigma$ lacking $v$, set $h\sigma=[v,\sigma]$, prepending $v$ to its increasing vertex list. If $\sigma$ contains $v$, set $h\sigma=0$. Since $K$ contains every nonempty subset of $V$, $[v,\sigma]$ is itself a simplex of $K$. Verify $\partial h+h\partial=1$.

In degree $-1$, $\varepsilon h(1)=\varepsilon[v]=1$. In degree zero, $h\varepsilon[w]=[v]$. If $w\ne v$, then $\partial h[w]=[w]-[v]$; if $w=v$ then $h[v]=0$. Either sum is $[w]$.

> continued in proofs/imp.simplex-chain-contraction.en.3.md
