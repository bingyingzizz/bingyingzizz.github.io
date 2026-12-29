# imp.normal-closure-exists-unique · implication · draft translation

Let $L$ be any such splitting field, and let $S$ be the set of roots of $f$ in it. Since $\alpha_i\in S$, we have $K\subseteq F(S)$. Hence
$$L=K(S)=F(S).$$
The set $S$ is finite, and each of its elements satisfies the nonzero polynomial $f\in F[X]$. By the characterization of finite extensions again, $[L:F]$ is finite. Moreover, $L$ is a splitting field of $f$ over $F$, so by `thm.normal-splitting` the extension $L/F$ is normal.

If $K\subseteq M\subseteq L$ and $M/F$ is normal, then $m_i$ has a root in $M$, namely $\alpha_i$, and so splits completely in $M$. Hence $M$ contains $S$, and therefore $M=L$. This is the minimality required of a normal closure.

> continued in proofs/imp.normal-closure-exists-unique.en.3.md
