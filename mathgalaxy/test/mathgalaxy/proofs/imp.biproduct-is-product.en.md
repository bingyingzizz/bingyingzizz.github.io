# imp.biproduct-is-product · implication · draft translation

def.pre-additive-category + def.product ⇒ prop.biproduct-is-product

Verifying the universal property from the biproduct identities

**From direct sum to product.** Multiply $i_1p_1+i_2p_2=1_M$ on the left by $p_1$ and on the right by $i_2$. Biadditivity of composition and $p_ki_k=1_{M_k}$ give $p_1i_2=p_1i_2+p_1i_2$, hence $p_1i_2=0$. Similarly $p_2i_1=0$.

Given $f_k:X\to M_k$, define $f=i_1f_1+i_2f_2$. Then $p_kf=f_k$. If $h$ also satisfies these two conditions, then $h=(i_1p_1+i_2p_2)h=i_1f_1+i_2f_2=f$. This verifies the universal property of the product.

> continued in proofs/imp.biproduct-is-product.en.2.md
