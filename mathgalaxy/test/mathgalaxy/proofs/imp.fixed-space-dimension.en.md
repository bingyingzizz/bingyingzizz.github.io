# imp.fixed-space-dimension · implication · draft translation

cor.idempotent-diagonal + prop.trace-basic + def.group-representation + def.group-character + def.character-inner-product + def.invariant-functor + def.characteristic ⇒ lem.fixed-space-dimension

Average the group action to obtain an idempotent projection

For the given representation put $P=|G|^{-1}\sum_{g\in G}\rho(g)$. For any $h\in G$, left multiplication by $h$ permutes the summation indices, so $\rho(h)P=|G|^{-1}\sum_g\rho(hg)=P$. Thus the image lies in the fixed subspace $V^G$. For $v\in V^G$ every term satisfies $\rho(g)v=v$, so $Pv=v$. This proves both $\operatorname{im}P=V^G$ and $P^2=P$.

> continued in proofs/imp.fixed-space-dimension.en.2.md
