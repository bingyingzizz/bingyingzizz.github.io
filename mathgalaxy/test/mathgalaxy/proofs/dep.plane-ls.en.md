# dep.plane-ls · implication (derived) · draft translation

thm.least-squares ⇒ ex.plane-projection

Least squares with the unit vectors along two coordinate axes as columns

Take $A=(e_1\ e_2)\in M_{3\times2}(\mathbb R)$. It has full column rank, its column space is $W$, and $A^{\mathsf T}A=I_2$. By `thm.least-squares`, for every $b=(b_1,b_2,b_3)^{\mathsf T}$, the unique vector minimizing $\|Ax-b\|_2$ is $x_0=A^{\mathsf T}b=(b_1,b_2)^{\mathsf T}$, and the fitted vector
$$Ax_0=AA^{\mathsf T}b=(b_1,b_2,0)^{\mathsf T}$$
is the orthogonal projection of $b$ onto $W$. This holds for every $b$, so the projection matrix is $AA^{\mathsf T}=\operatorname{diag}(1,1,0)=P$.

> continued in proofs/dep.plane-ls.en.2.md
