# imp.quaternion-model · implication · draft translation

def.quaternion-algebra + prop.polynomial-quotient-basis ⇒ prop.quaternion-model

Constructing two matrices over a quadratic quotient algebra

Let $K=F[X]/(X^2-a)$, and let $t$ be the residue class of $X$. By the remainder basis of a polynomial quotient ring, $1,t$ is a basis of $K$ over $F$, and it is not necessary to assume that $a$ is a nonsquare. In $M_2(K)$ take
$$I=\begin{pmatrix}t&0\\0&-t\end{pmatrix},\qquad J=\begin{pmatrix}0&b\\1&0\end{pmatrix}.$$
Multiplying entry by entry gives $I^2=a1_2,\ J^2=b1_2,\ JI=-IJ$. Hence every product can be reduced to a linear combination of $1_2,I,J,IJ$, and these elements span a unital associative subalgebra over $F$.

> continued in proofs/imp.quaternion-model.en.2.md
