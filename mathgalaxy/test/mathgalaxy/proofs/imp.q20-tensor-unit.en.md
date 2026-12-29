# imp.q20-tensor-unit · implication · draft translation

prop.balanced-tensor-universal + prop.tensor-preserves-direct-sums ⇒ prop.tensor-unit

Constructing inverse maps from multiplication and the unit

**Unit.** Multiplication $(r,n)\mapsto rn$ is balanced and biadditive. The induced homomorphism has inverse $n\mapsto 1\otimes n$, since $1n=n$ and $1\otimes rn=r\otimes n$. Both maps are compatible with the left $R$-action. The right unit isomorphism is given by $(m,r)\mapsto mr$ and $m\mapsto m\otimes1$, which similarly are inverse by the balancing relations and are compatible with the right $R$-action. Applying `prop.tensor-preserves-direct-sums` to the regular modules on the two sides yields the two formulas for free modules componentwise.

[Chinese original](./imp.q20-tensor-unit.md)
