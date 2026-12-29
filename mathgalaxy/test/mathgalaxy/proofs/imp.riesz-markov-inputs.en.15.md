# imp.riesz-markov-inputs · implication · draft translation

**Step 4: Representation lemma.** Let $f \in C_{c}(X)$. First assume $f \ge 0$ and write $M = \lVert f \rVert_{\infty}$, $K = \operatorname{supp} f$; choose $W = \operatorname{int} L \supseteq K$ in the preceding compact-neighborhood construction, then $\mu(W) < \infty$. Thus bounded measurable functions supported in $K$ are integrable, with absolute integral at most the bound of the function's absolute value times $\mu(W)$.

**Lower bound $\Lambda(f) \ge \int f\,\mathrm{d}\mu$:** For $n \ge 1$ define $t_i = iM/n$ ($i = 0, \ldots, n$) and $A_i = \{\, f > t_i \,\}$ (open; $A_n = \emptyset$), and set

$$s := \sum_{i=1}^{n} (t_i - t_{i-1})\,\chi_{A_i}.$$

> continued in proofs/imp.riesz-markov-inputs.en.16.md
