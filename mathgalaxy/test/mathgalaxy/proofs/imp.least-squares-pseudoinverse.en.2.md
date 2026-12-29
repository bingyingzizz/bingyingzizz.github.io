# imp.least-squares-pseudoinverse · implication · draft translation

Suppose $A$ has full column rank. Put $B=(A^{\dagger}A)^{-1}A^{\dagger}$, so $BA=I$. By the least-squares formula, for every $b$, $ABb$ is the orthogonal projection of $b$ onto the column space. By the self-adjointness criterion for orthogonal projections, $\langle ABx,y\rangle=\langle x,ABy\rangle$. Taking $x,y$ to be the coordinate vectors gives $(AB)^{\dagger}=AB$ entry by entry. Then $BA=I$ gives $ABA=A$, $BAB=B$, and $(BA)^{\dagger}=BA$. By uniqueness of the pseudoinverse, $A^+=B$, and substitution into the solution formula gives $x=A^+b$.

[Chinese original](./imp.least-squares-pseudoinverse.md)
