# imp.fourier-partial-sum-best-approximation · implication · draft translation

**Orthogonal projection.** Take $L=2\pi$ in `prop.circle-exponential-orthogonality`; then $(e_k)_{|k|\le N}$ is an orthonormal basis of its span. By `thm.projection-formula`, the orthogonal projection onto this finite-dimensional subspace is precisely $S_Nf$.

Hence for $|k|\le N$,
$$\langle f-S_Nf,e_k\rangle=a_k-a_k=0.$$
Thus $f-S_Nf$ is orthogonal to $S_Nf-T$. Expand the squared norm of $(f-S_Nf)+(S_Nf-T)$; the cross terms vanish, and by `prop.orthonormal-coordinates` the squared norm of $S_Nf-T$ equals the sum of squared coefficient moduli. This is the desired identity.

> continued in proofs/imp.fourier-partial-sum-best-approximation.en.5.md
