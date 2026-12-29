# imp.riesz-lp · implication · draft translation

Write $\mathcal S$ for the family of all sigma-finite measurable subsets of $X$, and set

$$M:=\sup_{E\in\mathcal S}\|g_E\|_q\le\|\Phi\|.$$

Take $\{E_n\}$ with $\|g_{E_n}\|_q \to M$, and set $F = \bigcup_n E_n$ (still sigma-finite). Then $\|g_F\|_q \ge \|g_{E_n}\|_q$ for all $n$, so $\|g_F\|_q = M$.

Choose measurable representatives and extend by zero outside their respective domains. Compare only two restrictions at a time below, allowing exceptional null sets to depend on the compared sets. If $A\supseteq F$ is also sigma-finite, uniqueness of the restrictions gives $g_A=g_F$ almost everywhere on $F$, and $g_A=g_{A\setminus F}$ almost everywhere on $A\setminus F$. Thus

> continued in proofs/imp.riesz-lp.en.3.md
