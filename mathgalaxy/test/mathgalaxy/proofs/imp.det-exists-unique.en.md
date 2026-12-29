# imp.det-exists-unique · implication · draft translation

prop.alternating-sign + prop.permutation-sign + prop.basis-unique-expansion + def.determinant ⇒ thm.det-exists-unique

Derive the Leibniz formula by expanding in the basis, then verify it term by term

Fix the ordered basis $(e_1,\ldots,e_n)$. When $n=0$, normalization already determines the unique value. Suppose $n>0$ and write $v_j=\sum_i a_{ij}e_i$. If $D$ satisfies the conditions, every term in the multilinear expansion containing repeated basis vectors vanishes. The indices of the remaining terms form permutations. By alternation, the sign rule under permutations, and normalization,

$$D(v_1,\ldots,v_n)=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_{j=1}^n a_{\sigma(j),j}.$$

> continued in proofs/imp.det-exists-unique.en.2.md
