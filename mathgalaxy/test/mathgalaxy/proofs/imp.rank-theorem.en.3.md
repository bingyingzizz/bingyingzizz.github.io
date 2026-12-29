# imp.rank-theorem · implication · draft translation

**Step three: $\widehat f$ is independent of $y''$.** By the chain rule,
$$
D(f\circ\varphi^{-1})(y)=Df(\varphi^{-1}(y))\,D\varphi^{-1}(y).
$$
Since $D\varphi^{-1}(y)$ is invertible, the rank of the composite equals that of $Df(\varphi^{-1}(y))$, constantly $r$ by the constant-rank assumption. On the other hand, its matrix is
$$
\begin{pmatrix}I_r&0\\D_{y'}\widehat f&D_{y''}\widehat f\end{pmatrix}.
$$
whose rank is $r+\operatorname{rank}D_{y''}\widehat f$. Hence $D_{y''}\widehat f=0$. Since $B''$ is convex, for fixed $y'$, applying `thm.mean-value-multi` along arbitrary segments gives $\widehat f(y',y'')=h(y')$.

> continued in proofs/imp.rank-theorem.en.4.md
