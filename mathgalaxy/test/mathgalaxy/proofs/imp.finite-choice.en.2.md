# imp.finite-choice · implication · draft translation

When $n=0$, $I$ is empty; take the empty function. Suppose the conclusion holds for $n$, and let there be a bijection $h:n+1\to I$. Put $j=h(n)$. The restriction of $h$ to $n$ is a bijection onto $I\setminus\{j\}$, so the induction hypothesis gives a choice function on the remaining indices, denoted $g$. Since $A_j$ is nonempty, there exists $a\in A_j$. Then $g\cup\{(j,a)\}$ is the desired function, because $j$ is not in the domain of $g$.

The induction step selects just one element from one nonempty set; it does not make infinitely many choices simultaneously. ∎

[Chinese original](./imp.finite-choice.md)
