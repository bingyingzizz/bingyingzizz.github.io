# imp.flabby-sheaf-acyclic · implication · draft translation

If $x\in U\setminus V$ exists, by `prop.sheaf-epi-criterion` there is an open subset containing $x$, say $W\subseteq U$, and $b'\in B(W)$ with image $c|_W$. By `cor.section-functor-limits` the sections functor preserves kernels, so $b|_{V\cap W}-b'|_{V\cap W}$ comes from $A(V\cap W)$, say $a$. By flabbiness, $a$ extends to $\tilde a\in A(X)$. Then $b$ and $b'+\tilde a|_W$ agree on $V\cap W$ and glue to a section over $V\cup W$ mapping to $c$, contrary to maximality. Hence $V=U$.

**Flabbiness of the quotient.** Suppose $B$ is also flabby. Given $c\in C(V)$, the preceding paragraph lifts it to $b\in B(V)$, which extends to $\tilde b\in B(X)$. The image of $\tilde b$ in $C(X)$ extends $c$.

> continued in proofs/imp.flabby-sheaf-acyclic.en.4.md
