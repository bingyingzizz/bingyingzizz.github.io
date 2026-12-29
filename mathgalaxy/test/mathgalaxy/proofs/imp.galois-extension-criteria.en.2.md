# imp.galois-extension-criteria · implication · draft translation

**Comparing the group order with the fixed field.** For an arbitrary finite extension $K/F$, take $K$ as the target field in the upper bound of the embedding count theorem. Every automorphism is an embedding, so $|G|\le[K:F]$; here normality need not be known in advance. The intermediate field is a finite-dimensional subspace over $F$, and the original $F$-basis also spans $K$ over that intermediate field, so both steps of the tower are finite. Hence Artin's fixed field theorem can be applied to the finite group $G$, and the tower formula then gives
$$[K:F]=[K:K^G][K^G:F]=|G|\,[K^G:F].$$
Therefore $|G|=[K:F]$ if and only if $K^G=F$.

> continued in proofs/imp.galois-extension-criteria.en.3.md
