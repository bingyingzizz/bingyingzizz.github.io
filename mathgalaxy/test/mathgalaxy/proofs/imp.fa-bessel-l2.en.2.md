# imp.fa-bessel-l2 · implication · draft translation

By the existence theorem for orthonormal bases, choose an orthonormal basis $(e_i)_{i\in I}$. Set $Ux=(\langle x,e_i\rangle)_{i\in I}$. The inner product is linear in its first variable, so $U$ is linear. Bessel's inequality guarantees $Ux\in\ell^2(I)$, and completeness of the basis together with Parseval's identity gives $\|Ux\|_2=\|x\|$; hence $U$ is injective and preserves distances. By `prop.ell2-hilbert`, the norm of the target space also comes from an inner product, and applying the polarization identity to both sides gives $\langle Ux,Uy\rangle=\langle x,y\rangle$.

> continued in proofs/imp.fa-bessel-l2.en.3.md
