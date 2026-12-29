# def-dep.sieveequiv-sheafification · implication · draft translation

**(1) $\implies$ (2).** Suppose $R \in J(X)$. For every sheaf $F$, its gluing axiom says that the restriction map $\operatorname{Hom}(h_{X}, F) \to \operatorname{Hom}(R, F)$ is bijective. By the universal property of sheafification,

$$\operatorname{Hom}(\underline{X}, F) \cong \operatorname{Hom}(h_{X}, F) \xrightarrow{\ \sim\ } \operatorname{Hom}(R, F) \cong \operatorname{Hom}(\widetilde{R}, F),$$

the composite is precomposition along $u$, namely $u^{*}$. Thus for every sheaf $F$, $u^{*} : \operatorname{Hom}(\underline{X}, F) \to \operatorname{Hom}(\widetilde{R}, F)$ is bijective; by `lem.yoneda`, $u$ is an isomorphism.

> continued in proofs/def-dep.sieveequiv-sheafification.en.5.md
