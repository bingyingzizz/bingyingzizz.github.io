# imp.spectral-normal · implication · draft translation

1. **Self-adjoint case.** Suppose $T$ is self-adjoint. Regard $V$ as a real vector space (with real dimension twice its complex dimension) with real inner product $\operatorname{Re}\langle\cdot,\cdot\rangle$; $T$ is self-adjoint, hence real symmetric as a real-linear operator. By `thm.spectral-theorem`, all eigenvalues are real, and $V=\bigoplus_{\lambda}E_\lambda$, $E_\lambda=\ker(T-\lambda I)$. $T$ commutes with multiplication by $i$, so each $E_\lambda$ is a complex subspace. If $x,y$ belong to distinct eigenspaces, then $x$ and $ix$ are both real-orthogonal to $y$. Thus the real and imaginary parts of $\langle x,y\rangle$ both vanish. By Gram–Schmidt, choose a complex orthonormal basis in each $E_\lambda$; 

> continued in proofs/imp.spectral-normal.en.3.md
