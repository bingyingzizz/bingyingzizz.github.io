# imp.lazard · implication · reviewed translation

**From colimits to flatness.** For any left module $M$, by `prop.balanced-tensor-universal`,
$$(\varinjlim_i F_i)\otimes_R M\cong\varinjlim_i(F_i\otimes_R M).$$
Indeed, homomorphisms from the left-hand side to an abelian group correspond to compatible families of balanced maps on the $F_i\times M$. Filtered colimits of modules and abelian groups are computed on underlying sets, because finitely many elements and relations can be realized at a common stage. They preserve kernels (filtered colimits of sets preserve finite limits) and cokernels (colimits preserve colimits), and hence are exact. By `prop.free-flat`, each $F_i$ is free and hence flat, so the left-hand side is exact in $M$.

> continued in proofs/imp.lazard.en.3.md
