# imp.cohomology-on-homotopy · implication · draft translation

**Induced morphisms.** By `def.cohomology`, write $i_K:Z^nK\to K^n$ for the cocycle inclusion and $q_K:Z^nK\to H^nK$ for the quotient map. By `def.category-of-complexes` a cochain map satisfies $d_Lf=fd_K$, hence $d_L^nf^ni_K=f^{n+1}d_K^ni_K=0$, so $f^ni_K$ factors uniquely through $i_L$ as $i_LZ^n(f)$. By $f^nd_K^{n-1}=d_L^{n-1}f^{n-1}$ and the fact that $K^{n-1}\to B^nK$ is epic, $Z^n(f)$ maps coboundaries to coboundaries. Thus $q_LZ^n(f)$ vanishes on $B^nK$ and factors uniquely as $H^n(f)q_K$. Uniqueness of the two factorizations gives preservation of identities, composition, and addition.

> continued in proofs/imp.cohomology-on-homotopy.en.3.md
