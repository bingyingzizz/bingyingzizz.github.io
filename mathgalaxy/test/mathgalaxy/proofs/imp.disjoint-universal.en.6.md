# imp.disjoint-universal · implication · draft translation

**(1) $\implies$ (2).** Let $J$ satisfy both covering conditions (the canonical topology is one such topology). Let $T \to h_{X}$ be a morphism of sheaves and put $T_{i} := T \times_{h_{X}} h_{X_{i}}$. It suffices to show that for every sheaf $F$, restriction gives a bijection
$$\operatorname{Hom}(T, F) \;\cong\; \prod_{i} \operatorname{Hom}(T_{i}, F).$$
Given $\alpha_{i} : T_{i} \to F$ and $t \in T(Z)$, let $g : Z \to X$ be the image of $t$, and put $Z_{i} = Z \times_{X} X_{i}$. The family $(Z_{i} \to Z)$ generates $g^{*}S$, which by pullback stability in `def.grothendieck-topology` covers $Z$, and $t|_{Z_{i}} \in T_{i}(Z_{i})$. The elements $u_{i} := \alpha_{i}(t|_{Z_{i}})$ are compa

> continued in proofs/imp.disjoint-universal.en.7.md
