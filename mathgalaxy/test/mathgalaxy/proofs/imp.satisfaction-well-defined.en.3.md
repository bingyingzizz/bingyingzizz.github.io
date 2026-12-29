# imp.satisfaction-well-defined · implication · draft translation

**Satisfaction.** Term values have been determined. Take $X$ to be the power set of $E$. Associate to each atomic formula the set of assignments satisfying it according to the clauses. For $U,W\in X$ and variable $x$ put
$$\begin{aligned}
N(U)&=E\setminus U,\\
C(U,W)&=U\cap W,\\
Q_x(U)&=\{s\in E:\forall a\in A,\ s[x\mapsto a]\in U\}.
\end{aligned}$$
By the recursive definition for formulas in unique readability, there is a unique map $F$ taking these atomic values and compatible with $N$, $C$ and $Q_x$. Define $\mathfrak A\models\varphi[s]$ if and only if $s\in F(\varphi)$; the three recursive equations become the satisfaction clauses for negation, conjunction and universal quantificat

> continued in proofs/imp.satisfaction-well-defined.en.4.md
