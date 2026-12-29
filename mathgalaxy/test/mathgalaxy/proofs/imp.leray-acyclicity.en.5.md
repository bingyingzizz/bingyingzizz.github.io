# imp.leray-acyclicity · implication · draft translation

**Apply the functor.** For $F(C)$, the differential $F(C^n)\to F(C^{n+1})$ factors as the composite of the epimorphism $F(C^n)\to F(Z^{n+1})$ and the monomorphism $F(Z^{n+1})\to F(C^{n+1})$. Therefore its kernel in degree $n$ and the image of the preceding differential are both $F(Z^n)$, making $F(C)$ acyclic. By `prop.additive-iff-preserves-biproduct`, $F$ preserves the inclusions and projections of biproducts. Applying it degreewise to the block differential yields $F(C)=M(F(a))$. Then by `prop.quasi-iso-cone-acyclic`, $F(a)$ is a quasi-isomorphism. ∎

[Chinese original](./imp.leray-acyclicity.md)
