# def-dep.cgexp-cc · equivalence · draft translation

 a map from $W$ to $[X\boxtimes Y,Z]$ transposes to $W\boxtimes(X\boxtimes Y)\to Z$. Rearrange parentheses by the product universal property, then apply adjunction twice to obtain $W\to[X,[Y,Z]]$. This bijection is natural in $W$. Substituting the respective identity maps in the forward and reverse directions gives two continuous maps; naturality ensures that the bijection and its inverse are precisely postcomposition with these maps, so they are inverse. Taking $W$ to be a point shows that the resulting homeomorphism is pointwise transposition. Finally for arbitrary topological spaces $X,Y,Z$, apply this result to $kX,kY,kZ$; using `prop.k-product` twice and $k(kZ)=kZ$ gives the general formula.

> continued in proofs/def-dep.cgexp-cc.en.7.md
