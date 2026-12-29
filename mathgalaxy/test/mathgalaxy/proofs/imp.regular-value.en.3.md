# imp.regular-value · implication · draft translation

**Step two: local solution.** Write $x_0=(u_0,v_0)$. For $F(u,v)=f(u,v)-c$, we have $F(x_0)=0$ and $D_vF(x_0)$ invertible. The implicit function theorem gives open neighborhoods $V\ni u_0$ and $W\ni v_0$, and a $C^1$ function $g:V\to W$, such that within $V\times W$, $F(u,v)=0$ if and only if $v=g(u)$.

**Step three: identify the graph.** By step two,
$$f^{-1}(c)\cap(V\times W)=\{(u,g(u)):u\in V\}.$$
There is such a graph near every preimage point, giving an embedded submanifold of dimension $n-m$. If $f$ is smooth, the identity $Dg=-(D_vF)^{-1}D_uF$ evaluated along the graph raises regularity one order at a time to give a smooth graph.

> continued in proofs/imp.regular-value.en.4.md
