# imp.riesz-markov-inputs · implication · draft translation

**(c) Measurability:** Assume $\mu^{*}(A) < \infty$ (otherwise the right side is $+\infty$ and the inequality is clear). Given $\varepsilon > 0$, choose open $V \supseteq A$ such that $\mu(V) < \mu^{*}(A) + \varepsilon$. By (a) choose compact $K \subseteq V \cap U$ such that $\nu(K) > \mu(V \cap U) - \varepsilon$. By $K \subseteq U$ obtain $A \setminus U \subseteq V \setminus K$, with $V \setminus K$ open; also $A \cap U \subseteq V \cap U$. Thus

$$\mu^{*}(A \cap U) + \mu^{*}(A \setminus U) \le \mu(V \cap U) + \mu(V \setminus K) \le (\nu(K) + \varepsilon) + \mu(V \setminus K) \le \mu(V) + \varepsilon < \mu^{*}(A) + 2\varepsilon.$$

Let $\varepsilon \to 0$ to finish. ∎

> continued in proofs/imp.riesz-markov-inputs.en.13.md
