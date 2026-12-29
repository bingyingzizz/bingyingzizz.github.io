# imp.compact-de-rham-betti · implication · draft translation

By the definition of singular cohomology, cocycles vanish on $B_k$ and coboundaries vanish on $Z_k$. Restriction thus gives a real linear map

$$H^k_{\mathrm{sing}}(M;\mathbb R)\longrightarrow\operatorname{Hom}_{\mathbb Z}(Z_k/B_k,\mathbb R).$$

Given a homomorphism on the right, pull it back to $Z_k$ and extend to $C_k$. The resulting cochain is closed, proving surjectivity. If a cocycle vanishes on $Z_k$, it factors through $\partial_k$ as a homomorphism on $B_{k-1}$. Extending the latter to $C_{k-1}$ gives a cochain whose coboundary is the original cocycle, proving injectivity. In degree zero take $C_{-1}=B_{-1}=0$, and the kernel is immediately zero.

> continued in proofs/imp.compact-de-rham-betti.en.11.md
