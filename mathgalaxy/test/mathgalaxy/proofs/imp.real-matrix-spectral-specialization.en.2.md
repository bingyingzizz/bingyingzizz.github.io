# imp.real-matrix-spectral-specialization · implication · draft translation

For $A\in M_n(\mathbb R)$ equip $\mathbb R^n$ with its standard inner product and use the matrix–linear map correspondence to take $T(x)=Ax$. If $A^{\mathsf T}=A$, then $\langle Tx,y\rangle=x^{\mathsf T}A^{\mathsf T}y=x^{\mathsf T}Ay=\langle x,Ty\rangle$, so $T$ is self-adjoint. By `thm.spectral-theorem`, there is an orthonormal eigenbasis $q_1,\ldots,q_n$; let $Q$ have these vectors as columns and let $\Lambda$ be the diagonal matrix of their real eigenvalues. From $AQ=Q\Lambda$ and $Q^{\mathsf T}Q=I$ we obtain $Q^{\mathsf T}AQ=\Lambda$.

> continued in proofs/imp.real-matrix-spectral-specialization.en.3.md
