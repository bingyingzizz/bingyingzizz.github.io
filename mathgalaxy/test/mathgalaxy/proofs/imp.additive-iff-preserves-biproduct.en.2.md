# imp.additive-iff-preserves-biproduct · implication · draft translation

By `def.additive-functor`, if $F$ is additive then $1_{F0}=F(1_0)=0$, so composing any morphism into or out of $F0$ with this identity gives zero. Thus $F0$ is both initial and terminal, i.e. a zero object. By `def.additive-category` and `prop.biproduct-is-product`, for biproduct inclusions $i_j$ and projections $p_j$, the functor $F$ preserves the identities $p_j i_j=1$, $p_j i_k=0$ ($j\ne k$), and $i_1p_1+i_2p_2=1$. These identities give the universal properties of product and coproduct. For example, given $u_j:T\to F(X_j)$, the unique morphism having components $u_j$ is $\sum_j F(i_j)u_j$. Thus condition 1 implies condition 2.

> continued in proofs/imp.additive-iff-preserves-biproduct.en.3.md
