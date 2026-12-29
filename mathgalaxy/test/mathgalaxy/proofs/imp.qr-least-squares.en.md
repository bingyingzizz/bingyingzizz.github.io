# imp.qr-least-squares · implication (derived) · draft translation

thm.qr-decomposition + prop.inner-pythagoras + def.orthogonal-projection + prop.conjugate-transpose-laws ⇒ thm.least-squares

Reducing least squares to a single back substitution via thin QR decomposition

By thin QR decomposition write $A=QR$, $Q^{\dagger}Q=I$, with $R$ upper triangular and positive on the diagonal. Back substitution from the last row divides at each step by a nonzero diagonal entry, so $R$ is invertible. Let $x_0$ be the unique solution of $Rx_0=Q^{\dagger}b$. Then $Q^{\dagger}(b-Ax_0)=0$, so the residual is orthogonal to the column space of $Q$. Since $R$ is invertible, this is also the column space of $A$, and $Ax_0$ is precisely the orthogonal projection.

> continued in proofs/imp.qr-least-squares.en.2.md
