# imp.lagrange · implication · draft translation

**Step 2: Each left coset is equinumerous with $H$.** The map $\varphi : H \to gH$, $h \mapsto gh$, has inverse $gh \mapsto h$ (by the left cancellation law in `prop.group-basic`, $gh_1 = gh_2 \implies h_1 = h_2$). Hence $|gH| = |H|$.

**Step 3: Count by cosets.** Let the distinct left cosets be $g_1H, \ldots, g_k H$. By Step 1, $G = \bigsqcup_{i} g_i H$. Taking cardinalities on both sides and applying Step 2 gives

$$|G| = \sum_{i=1}^{k} |g_i H| = k \, |H|,$$

Hence $|H| \mid |G|$ and $k = |G|/|H| = [G : H]$. ∎

Let $H$ be a subgroup of a finite group $G$. Then the distinct left cosets partition $G$, and the subgroup index satisfies
$$|G|=[G:H]\,|H|.$$
In particular, $|H|$ divides $|G|$.

> continued in proofs/imp.lagrange.en.3.md
