# imp.implicit-function · implication · reviewed translation

thm.inverse-function + thm.chain-rule-multi ⇒ thm.implicit-function

Applying the inverse function theorem to $\Phi(x,y) = (x, F(x,y))$ $\implies$ the implicit function theorem

Put $\Phi(x,y)=(x,F(x,y))$. This is a $C^1$ map with $\Phi(a,b)=(a,0)$. Its derivative is block lower triangular,
$$D\Phi(x,y)=\begin{pmatrix}I_n&0\\D_xF(x,y)&D_yF(x,y)\end{pmatrix},\qquad \det D\Phi=\det D_yF.$$
and is invertible at $(a,b)$. The inverse function theorem gives open neighborhoods $O\subset U$ and $P\ni(a,0)$ such that $\Phi:O\to P$ is a $C^1$ diffeomorphism and $D\Phi$ is invertible throughout $O$. Thus $D_yF$ is also invertible throughout $O$.

> continued in proofs/imp.implicit-function.en.2.md
