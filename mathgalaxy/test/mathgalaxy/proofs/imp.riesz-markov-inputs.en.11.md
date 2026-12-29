# imp.riesz-markov-inputs · implication · draft translation

**(b) Splitting estimate:** If $V$ is open and $K \subseteq V$ compact, then $\nu(K) + \mu(V \setminus K) \le \mu(V)$. Proof: Take $f \prec V \setminus K$ and $g$ ($0 \le g \le 1$, $\operatorname{supp} g \subseteq K$). By `prop.hausdorff-compact-closed`, $K$ is closed so $V\setminus K$ is open. The two supports are disjoint and contained in $V$, hence $f + g \prec V$ and therefore $\Lambda(f) + \Lambda(g) \le \mu(V)$. Take the supremum over $f$ first to obtain $\mu(V \setminus K) + \Lambda(g) \le \mu(V)$, then over $g$. ∎

> continued in proofs/imp.riesz-markov-inputs.en.12.md
