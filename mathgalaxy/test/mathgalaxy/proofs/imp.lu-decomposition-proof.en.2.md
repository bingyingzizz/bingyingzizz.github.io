# imp.lu-decomposition-proof · implication · draft translation

Induct on the order, proving existence both without row interchanges and with row interchanges allowed. For order $1$, take $L=(1)$ and $U=A$. Suppose $n\ge2$. In the first case take $P_0=I$; in the second case, since the first column is nonzero, interchange rows to make the first entry nonzero. By `prop.elementary-action`, row interchanges are implemented by left multiplication by invertible elementary matrices; the row-interchange matrices used and their subsequent products are permutation matrices as defined in `def.permutation-matrix`. Write

$$P_0A=\begin{pmatrix}a&b^{\mathsf T}\\c&D\end{pmatrix},\quad a\ne0,\qquad S=D-cb^{\mathsf T}/a.$$

> continued in proofs/imp.lu-decomposition-proof.en.3.md
