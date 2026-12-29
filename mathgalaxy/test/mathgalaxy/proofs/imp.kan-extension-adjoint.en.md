# imp.kan-extension-adjoint · implication · draft translation

def.kan-extension + def.universal-arrow + prop.adjunction-universal-arrows + ax.choice ⇒ prop.kan-extension-adjoint

Read Kan extensions as universal arrows

Since $\mathcal C,\mathcal C'$ are small and $\mathcal D$ is locally small, both functor categories are locally small. Fix $F:\mathcal C\to\mathcal D$. By `def.kan-extension`, $(p_{!}F,\eta_F)$ is the left Kan extension of $F$ along $p$ if and only if for every $G:\mathcal C'\to\mathcal D$, each natural transformation $\gamma:F\to p^{-1}G$ arises from exactly one natural transformation $u:p_{!}F\to G$ via
$$\gamma=(p^{-1}u)\circ\eta_F$$
This means precisely that $(p_{!}F,\eta_F)$ is a universal arrow from the object $F$ to the functor $p^{-1}$.

> continued in proofs/imp.kan-extension-adjoint.en.2.md
