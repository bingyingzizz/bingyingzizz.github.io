# imp.hermitian-spectral · implication · draft translation

thm.spectral-matrix + prop.conjugate-transpose-laws ⇒ cor.hermitian-spectral

Compare the diagonal matrix and its conjugate transpose in an orthonormal eigenbasis

If $A^{\dagger}=A$, then $A^{\dagger}A=A^2=AA^{\dagger}$, so $A$ is normal. By `thm.spectral-matrix` obtain a unitary matrix $U$ such that $D=U^{\dagger}AU$ is diagonal. By the conjugate-transpose product formula, $D^{\dagger}=U^{\dagger}A^{\dagger}U=D$, so every diagonal entry equals its conjugate and is real. These are exactly all eigenvalues of $A$. Conversely, if $A=UDU^{\dagger}$ and $D$ is a real diagonal matrix, then $A^{\dagger}=UD^{\dagger}U^{\dagger}=A$.

> continued in proofs/imp.hermitian-spectral.en.2.md
