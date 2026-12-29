# imp.jacobi-laws-proof · implication · draft translation

**Reciprocity and supplementary formulas.** If $\gcd(m,n)=1$, each pair $p_i,q_j$ consists of distinct odd primes. By multiplicativity and quadratic reciprocity,
$$\left(\frac{m}{n}\right)\left(\frac{n}{m}\right)=\prod_{i,j}\left(\frac{p_i}{q_j}\right)\left(\frac{q_j}{p_i}\right)=(-1)^{\sum_{i,j}h(p_i)h(q_j)}=(-1)^{h(m)h(n)}.$$
The final step used only parity of the exponents. Applying the two prime-modulus supplementary formulas separately to each $q_j$ gives
$$\left(\frac{-1}{n}\right)=(-1)^{\sum_j h(q_j)}=(-1)^{h(n)},\qquad \left(\frac{2}{n}\right)=(-1)^{\sum_j k(q_j)}=(-1)^{k(n)}.$$

> continued in proofs/imp.jacobi-laws-proof.en.5.md
