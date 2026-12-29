# imp.cond-equivalence-effective · implication · draft translation

def.condensed-set + prop.cond-limits-colimits + thm.sheafification ⇒ prop.cond-equivalence-effective

Identifying the equivalence relation with the kernel pair of the quotient map

On the site of `def.condensed-set` take the quotient presheaf sectionwise $P(T)=X(T)/R(T)$. By `prop.cond-limits-colimits`, finite limits are computed pointwise, so $R(T)$ is an equivalence relation on a set. Hence in presheaves $R=X\times_P X$, and $P$ is the coequalizer of the two projections. By `thm.sheafification`, sheafification is a left adjoint, so $Y=aP$ is the coequalizer in sheaves. Sheafification is also left exact and fixes the sheaves $X,R$, so sends the pullback above to $R\cong X\times_Y X$.

[Chinese original](./imp.cond-equivalence-effective.md)
