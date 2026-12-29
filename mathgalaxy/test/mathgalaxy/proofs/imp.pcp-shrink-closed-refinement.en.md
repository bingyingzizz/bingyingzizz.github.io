# imp.pcp-shrink-closed-refinement · implication · draft translation

def.paracompact + thm.paracompact-hausdorff-normal + lem.shrink + def.locally-finite-family ⇒ prop.paracompact-closed-refinement

Applying the shrinking lemma to a locally finite open refinement

Let $\mathcal{U}$ be an open cover of a paracompact Hausdorff space $X$.

Paracompactness gives a locally finite open refinement $\mathcal{V} = \{ V_{i} \}$. By the normality theorem for paracompact Hausdorff spaces, $X$ is normal, so apply the shrinking lemma to $\mathcal{V}$ to obtain an open cover $\{ W_{i} \}$ such that $\overline{W_{i}} \subseteq V_{i}$. A locally finite open cover is point-finite, so the shrinking lemma applies.

Set $F_{i} := \overline{W_{i}}$:

> continued in proofs/imp.pcp-shrink-closed-refinement.en.2.md
