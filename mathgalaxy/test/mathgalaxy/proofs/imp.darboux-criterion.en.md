# imp.darboux-criterion · implication · draft translation

def.riemann-integrable + def.darboux-sum + prop.darboux-refinement ⇒ thm.darboux-criterion

Definition of integrability $\implies$ the Darboux criterion

Write $L^{*} := \sup_P L(f, P)$, $U^{*} := \inf_P U(f, P)$ (with $f$ bounded, $m_i, M_i$ the infima and suprema of $f$ on the subintervals, and $M := \sup|f|$).

By `prop.darboux-refinement` we have $L^{*} \le U^{*}$. Moreover, if $P$ has $r$ partition points, then for any partition $Q$, $P \cup Q$ splits at most $r$ subintervals relative to $Q$, with change $\le 2M\|Q\|$ in $L$ for each, and similarly $U$, so

$$L(f, Q) \ge L(f, P \cup Q) - 2Mr\|Q\| \ge L(f, P) - 2Mr\|Q\|, \qquad U(f, Q) \le U(f, P) + 2Mr\|Q\|. \tag{*}$$

> continued in proofs/imp.darboux-criterion.en.2.md
