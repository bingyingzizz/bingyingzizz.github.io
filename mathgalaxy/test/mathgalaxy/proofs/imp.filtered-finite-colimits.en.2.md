# imp.filtered-finite-colimits · implication · draft translation

**Arbitrary small coproducts.** Let $\{X_s\}_{s \in S}$ be any small family. By `def.filtered-category`, the collection $\mathcal{P}_{\mathrm{fin}}(S)$ of finite subsets, ordered by inclusion, forms a **filtered partially ordered set** (the union of two finite subsets is again finite); regard it as a category. For a finite subset $T \subseteq S$, set $X_T := \coprod_{s \in T} X_s$ (a finite coproduct, which exists). For $T \subseteq T'$ there is a canonical morphism $X_T \to X_{T'}$; this is the filtered diagram $\mathcal{P}_{\mathrm{fin}}(S) \to \mathcal{C}$. Set $X := \varinjlim_T X_T$ (the filtered colimit, which exists). It is the coproduct of $\{X_s\}$: a family $X_s \to Z$

> continued in proofs/imp.filtered-finite-colimits.en.3.md
