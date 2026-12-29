# imp.fa-closedcover-ubp · implication · draft translation

Let $F_k := \{x \in E : \sup_i \|u_i x\| \le k\}$. Every $\{x : \|u_i x\| \le k\}$ is closed (bounded linear operators are continuous by `thm.linear-continuous-bounded`, and the reverse triangle inequality gives continuity of the norm); arbitrary intersections of closed sets are closed, so $F_k$ is closed.
Pointwise boundedness gives $E=\bigcup_{k\ge1}F_k$. Since $E$ is complete, the Baire category theorem shows that $E$ is a Baire space. By the countable closed cover lemma, the union of the interiors of all $F_k$ is dense in $E$. Since $E$ contains its zero vector, at least one $F_k$ has nonempty interior, so there exist $x_0\in E$ and $r>0$ such that $B(x_0,2r)\subseteq F_k$.
For $\|x\| \le r$, 

> continued in proofs/imp.fa-closedcover-ubp.en.3.md
