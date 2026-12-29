# imp.arbitrary-product · implication · draft translation

**Construct a common codomain.** Regard the given family as the function graph $G=\{(i,A_i):i\in I\}$. By the definition of `def.pair`, $(i,A_i)=\{\{i\},\{i,A_i\}\}$, hence $\{i,A_i\}\in\bigcup G$ and $A_i\in\bigcup\bigcup G$. By `ax.union`, $\bigcup\bigcup G$ is a set. Then by `ax.sep` using the condition $\exists i\in I,\ (i,A)\in G$, separate from it all $A$ satisfying that condition. By `prop.ordered-pair-equality`, $(i,A)\in G$ if and only if $A=A_i$, so the resulting set is precisely the range $\{A_i:i\in I\}$. Taking its union gives the set $U=\bigcup_{i\in I}A_i$.

> continued in proofs/imp.arbitrary-product.en.3.md
