# imp.disjoint-universal · implication · draft translation

**Two facts about the initial object.** Suppose (1) holds. If $I$ has two distinct indices $i \ne j$, the initial object $0 = X_{i} \times_{X} X_{j}$ is **strict**. Suppose there exists $Y \to 0$, with composite $Y \to X$. By universality in `def.universal-colimit`, $Y = \coprod_{k} Y_{k}$, where $Y_{k} := Y \times_{X} X_{k}$. Because $Y \to X$ factors through the monomorphisms $X_{i}$ and $X_{j}$, the projections $Y_{i} \to Y$ and $Y_{j} \to Y$ are isomorphisms. Given $a, b : Y \to Z$, the coproduct universal property gives $c : Y \to Z$ whose restriction to the $i$th summand is $a$ and to the $j$th summand is $b$ (on the remaining summands take the restrictions of $a$). Thus $a = c = b$. Also 

> continued in proofs/imp.disjoint-universal.en.3.md
