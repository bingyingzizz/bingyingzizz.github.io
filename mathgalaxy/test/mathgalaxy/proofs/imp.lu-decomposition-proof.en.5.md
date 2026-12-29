# imp.lu-decomposition-proof · implication · draft translation

By induction take $QS=L_SU_S$, with $Q=I$ when no row interchanges are used, or with $Q$ a permutation matrix otherwise. Put $P=\operatorname{diag}(1,Q)P_0$, so

$$PA=\begin{pmatrix}1&0\\Qc/a&L_S\end{pmatrix}\begin{pmatrix}a&b^{\mathsf T}\\0&U_S\end{pmatrix}.$$

The lower-right block is $Qcb^{\mathsf T}/a+QS=QD$. The entry $Qc/a$ in the first column shows that subsequent row interchanges must also adjust the elimination multipliers already stored.

> continued in proofs/imp.lu-decomposition-proof.en.6.md
