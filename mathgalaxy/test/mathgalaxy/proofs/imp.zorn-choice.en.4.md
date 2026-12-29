# imp.zorn-choice · implication (derived) · draft translation

**④ A maximal element must be defined on all of $I$:** If there exists $i_{0} \in I \setminus \operatorname{dom} f$, use $A_{i_{0}} \ne \emptyset$ to choose $a \in A_{i_{0}}$. Then

$$f' = f \cup \{ (i_0, a) \}$$

still belongs to $\mathcal{F}$ ($i_{0} \notin \operatorname{dom} f$, so the function property is preserved), and $f \subset f'$, contradicting the maximality of $f$. Thus $\operatorname{dom} f = I$.

**⑤** Hence $f : I \to \bigcup _{i \in I} A_i$ and $f(i) \in A_i$ for every $i$, so $f$ is a choice function for the family. In particular, for an arbitrary family of nonempty sets $F$, take $I=F$ and $A_X=X$, yielding `ax.choice`. ∎

> continued in proofs/imp.zorn-choice.en.5.md
