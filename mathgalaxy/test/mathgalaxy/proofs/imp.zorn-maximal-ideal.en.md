# imp.zorn-maximal-ideal · implication · draft translation

lem.zorn + def.ideal + def.maximal-ideal + def.ring ⇒ thm.maximal-ideal-existence

Containing a proper ideal in a maximal ideal by Zorn’s lemma

Let $A \ne 0$ be a commutative ring with identity and let $I \subset A$ be a proper ideal. Consider

$$\mathcal{S} := \{\, J \trianglelefteq A : I \subseteq J,\ J \ne A \,\},$$

ordered by **inclusion**. The set $\mathcal{S}$ is nonempty since $I \in \mathcal{S}$.

**Every chain has an upper bound.** The empty chain has $I$ as an upper bound. For a nonempty chain $\{J_{\alpha}\}$, set $J := \bigcup_{\alpha} J_{\alpha}$.

> continued in proofs/imp.zorn-maximal-ideal.en.2.md
