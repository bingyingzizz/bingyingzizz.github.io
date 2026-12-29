# imp.finite-subgroup-product-cardinality · implication · draft translation

Set $L=H\cap K$. It contains the identity, and when $x,y\in L$, the element $xy^{-1}$ belongs to both subgroups. Thus the subgroup criterion gives $L\le H$. Map the set of left cosets in $H$, namely $H/L$, to $\{hK:h\in H\}$ by $hL\mapsto hK$. For $h_1,h_2\in H$ we have
$$h_1K=h_2K\iff h_2^{-1}h_1\in K\iff h_2^{-1}h_1\in L\iff h_1L=h_2L.$$
So the map is well defined and injective; surjectivity follows by construction. If $h_1k_1=h_2k_2$, then $h_2^{-1}h_1=k_2k_1^{-1}\in K$. Therefore these distinct left cosets of $K$ are pairwise disjoint and cover exactly $HK$. Each has $|K|$ elements, and by Lagrange's theorem there are $[H:L]=|H|/|L|$ of them. Hence 

> continued in proofs/imp.finite-subgroup-product-cardinality.en.3.md
