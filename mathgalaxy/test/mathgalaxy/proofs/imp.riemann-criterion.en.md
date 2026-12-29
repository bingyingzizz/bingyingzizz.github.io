# imp.riemann-criterion · implication · reviewed translation

thm.darboux-criterion + prop.darboux-refinement ⇒ thm.riemann-criterion

The Darboux criterion $\implies$ the oscillation criterion

Write $L^{*} = \sup_P L$ and $U^{*} = \inf_P U$. We always have $L(f, P) \le L^{*} \le U^{*} \le U(f, P)$, hence

$$U(f, P) - L(f, P) \ge U^{*} - L^{*}$$

**($\implies$)** Suppose $f$ is integrable, so $L^{*} = U^{*}$.

Given $\varepsilon > 0$, choose $P_1$ with $L(f, P_1) > L^{*} - \varepsilon/2$ and $P_2$ with $U(f, P_2) < U^{*} + \varepsilon/2$. Put $P = P_1 \cup P_2$.

By monotonicity under refinement,

$$U(f, P) - L(f, P) \le U(f, P_2) - L(f, P_1) < \varepsilon$$

> continued in proofs/imp.riemann-criterion.en.2.md
