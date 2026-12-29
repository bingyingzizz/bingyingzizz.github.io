# imp.darboux-criterion · implication · draft translation

**(i) Assume $L^{*} = U^{*} =: I$.** Given $\varepsilon > 0$ choose partitions $P_1, P_2$ such that $L(f, P_1) > I - \varepsilon$ and $U(f, P_2) < I + \varepsilon$. Put $P := P_1 \cup P_2$; by monotonicity under refinement, $L(f, P) > I - \varepsilon$ and $U(f, P) < I + \varepsilon$. Suppose $P$ has $r$ partition points and choose $\delta > 0$ with $2Mr\delta < \varepsilon$. For arbitrary $\|Q\| < \delta$ and tags $\xi$, by $(*)$,

$$I - 2\varepsilon < L(f, P) - 2Mr\|Q\| \le L(f, Q) \le S(f, Q, \xi) \le U(f, Q) \le U(f, P) + 2Mr\|Q\| < I + 2\varepsilon.$$

Thus $|S(f, Q, \xi) - I| < 2\varepsilon$ (with $\varepsilon$ arbitrary), and tagged sums converge to $I$.

> continued in proofs/imp.darboux-criterion.en.3.md
