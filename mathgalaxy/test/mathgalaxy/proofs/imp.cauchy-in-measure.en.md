# imp.cauchy-in-measure · implication · draft translation

def.cauchy-in-measure + def.convergence-in-measure + def.ae-convergence + prop.measurable-closure + prop.measure-basic + thm.cauchy-criterion ⇒ thm.cauchy-in-measure

A rapidly Cauchy subsequence makes the tail unions of exceptional sets shrink to zero in measure

**① Subsequence.** For each $j$ choose $n_j$ (strictly increasing) such that $\mu(\{|f_n-f_m|\ge2^{-j}\})\le2^{-j}$ for every $n,m\ge n_j$. Write $g_j=f_{n_j}$, $E_j=\{|g_{j+1}-g_j|\ge2^{-j}\}$; then $\mu(E_j)\le2^{-j}$.

**② Tail unions.** Let $F_k=\bigcup_{j\ge k}E_j$, $\mu(F_k)\le2^{1-k}$.

> continued in proofs/imp.cauchy-in-measure.en.2.md
