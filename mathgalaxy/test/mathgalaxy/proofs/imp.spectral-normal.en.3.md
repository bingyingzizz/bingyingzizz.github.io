# imp.spectral-normal · implication · draft translation

together they form a complex orthonormal basis of $V$, in which $T$ is diagonal with real diagonal entries.
2. **Normal case.** When $T$ is normal, write $T = A + iB$, where $A := (T + T^{\ast})/2$ and $B := (T - T^{\ast})/(2i)$. Here $T^{\ast}$ is the adjoint of the operator. The adjoint identities show that both operators are self-adjoint; expanding $T^{\ast}=A-iB$ gives $T^{\ast}T-TT^{\ast}=2i(AB-BA)$, so normality is equivalent to $AB=BA$.
3. By $AB = BA$, they are **simultaneously** diagonalizable in an orthonormal basis: for each eigenspace of $A$, denoted $E_\lambda$, if $Ax=\lambda x$, then $A(Bx)=B(Ax)=\lambda Bx$, hence $B(E_\lambda) \subseteq E_\lambda$. On $E_\lambda$, $B$ remains self-adjoint. Apply

> continued in proofs/imp.spectral-normal.en.4.md
