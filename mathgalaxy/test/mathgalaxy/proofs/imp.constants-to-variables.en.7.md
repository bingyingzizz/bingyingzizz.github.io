# imp.constants-to-variables · implication · draft translation

$\Gamma$ and $\varphi$ contain no constants from $C$. Therefore the premises are restored from $\gamma_i^c$ to $\gamma_i$, and the conclusion from $\varphi^c$ to $\varphi$, up to bound-variable renaming. Hence $\Gamma\vdash_{\mathcal L}\varphi$.

**Assertion 1.** If $\Gamma^c$ is inconsistent, propositional tautologies make every formula of $\mathcal L\cup C$ derivable. Choose an $\mathcal L$-sentence $\chi=\forall v\,(v=v)$, then $\chi^c=\chi$. $\Gamma^c$ derives $\chi$ and $\neg\chi$, so by the established result $\Gamma$ derives both; hence $\Gamma$ is inconsistent.

> continued in proofs/imp.constants-to-variables.en.8.md
