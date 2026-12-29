# imp.almost-uniform-convergence · implication · draft translation

def.almost-uniform-convergence + def.ae-convergence + def.convergence-in-measure + thm.egorov + prop.measure-basic ⇒ prop.almost-uniform-convergence

Control the pointwise exceptional set and the superlevel sets separately

If convergence is uniform, the exceptional set may be chosen empty. For almost uniform convergence, for each $k\ge1$ choose a measurable set $E_k$ so that $\mu(E_k)<2^{-k}$ and convergence is uniform on $E_k^c$. Any point $x$ where $f_n(x)$ fails to converge to $f(x)$ must belong to $\bigcap_k E_k$. The latter has measure zero, so convergence holds almost everywhere.

> continued in proofs/imp.almost-uniform-convergence.en.2.md
