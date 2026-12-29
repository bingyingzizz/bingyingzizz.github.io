# imp.mf2-frobenius-integral · implication (derived) · draft translation

**Construct a commuting frame.** At the chosen point $p$ reorder local coordinates so that the first $k$ coordinate differentials restricted to $\mathcal D_p$ form a basis of the dual space, and shrink the neighborhood to retain this property everywhere. Use `prop.distribution-local-frame` to choose a local frame $Z_1,\ldots,Z_k$; the determinant of the square matrix $\bigl(Z_i(x^j)\bigr)_{i,j\le k}$ is everywhere nonzero. By `prop.det-invertible` this matrix is invertible; by `lem.matrix-inverse-regularity` its inverse is smooth. Changing the frame by the inverse matrix gives a frame of $\mathcal D$, denoted $X_1,\ldots,X_k$, satisfying $X_i(x^j)=\delta_i^j$ ($j\le k$). Thus


> continued in proofs/imp.mf2-frobenius-integral.en.3.md
