# imp.flabby-sheaf-acyclic · implication · reviewed translation

If there is some $x\in U\setminus V$, then by `prop.sheaf-epi-criterion` there exist, around $x$, an open set $W\subseteq U$ and $b'\in B(W)$ whose image is $c|_W$. By `cor.section-functor-limits`, the section functor preserves kernels, so $b|_{V\cap W}-b'|_{V\cap W}$ comes from a section of $A(V\cap W)$, call it $a$. By flabbiness, $a$ extends to $\tilde a\in A(X)$. Then $b$ and $b'+\tilde a|_W$ agree on $V\cap W$ and glue to a section over $V\cup W$ that maps to $c$, contradicting maximality. Hence $V=U$.

> continued in proofs/imp.flabby-sheaf-acyclic.en.4.md
