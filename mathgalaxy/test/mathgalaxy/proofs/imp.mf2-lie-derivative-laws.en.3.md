# imp.mf2-lie-derivative-laws · implication · draft translation

**Vector fields.** In coordinates $\partial_t\varphi_t|_0=X$. By `thm.mixed-partials`, interchange the spatial and temporal derivatives to obtain $\partial_t D\varphi_t|_0=DX$. Differentiating the inverse-matrix identity gives $\partial_t(D\varphi_t)^{-1}|_0=-DX$. Hence
$$\left.\partial_t\right|_0\big((D\varphi_t)^{-1}Y(\varphi_t)\big)=DY\,X-DX\,Y=[X,Y],$$
The final equality is the coordinate formula in `prop.lie-bracket-coordinate`.

> continued in proofs/imp.mf2-lie-derivative-laws.en.4.md
