# imp.finite-choice · implication · reviewed translation

For $n=0$ the set $I$ is empty, so take the empty function. Suppose the conclusion holds for $n$ and there is a bijection $h:n+1\to I$. Define $j=h(n)$. The restriction of $h$ to $n$ is a bijection onto $I\setminus\{j\}$. The inductive hypothesis therefore supplies a choice function $g$ on those remaining indices. Since $A_j$ is nonempty, there exists $a\in A_j$. The desired function is $g\cup\{(j,a)\}$, because $j$ does not belong to the domain of $g$.

The induction step selects one element from one nonempty set, rather than infinitely many elements simultaneously. ∎

[Chinese original](./imp.finite-choice.md)
