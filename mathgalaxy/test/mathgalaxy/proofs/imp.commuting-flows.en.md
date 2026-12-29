# imp.commuting-flows · implication · draft translation

prop.lie-derivative-laws + prop.flow-lie-derivative + thm.flow-local + prop.differential-chain-rule + thm.maximal-flow + def.tensor-pullback ⇒ prop.commuting-flows

Deduce integral curves from flow invariance, then differentiate the local commutation identity

**Equivalence of (1) and (2).** By `prop.lie-derivative-laws`, $\mathcal L_XY=[X,Y]$. The pullback of a vector field along a flow is $(\varphi_s^*Y)_p=(\mathrm d\varphi_s)_p^{-1}(Y_{\varphi_s(p)})$, so (2) states that $\varphi_s^*Y=Y$ holds on the domain of $\varphi_s$. By `prop.flow-lie-derivative` this is equivalent to $\mathcal L_XY=0$.

> continued in proofs/imp.commuting-flows.en.2.md
