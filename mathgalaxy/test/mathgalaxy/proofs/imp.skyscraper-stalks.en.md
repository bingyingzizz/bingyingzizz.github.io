# imp.skyscraper-stalks · implication · reviewed translation

def.skyscraper-sheaf + def.stalk ⇒ prop.skyscraper-stalks

Definition of a skyscraper sheaf $\implies$ its stalks

**Step 1. Sections.** By definition $(i_{x,*}A)(U)$ is $A$ when $x \in U$ and $0$ otherwise. Restriction is $\mathrm{id}_{A}$ when $x \in U \subseteq V$ and zero otherwise.

**Step 2. Stalks.** The stalk is the filtered colimit over the open neighborhoods of $y$,

$$(i_{x,*}A)_{y} = \varinjlim_{U \ni y}\ (i_{x,*}A)(U) .$$

**Step 3. The case $y \in \overline{\{x\}}$.** By the closure criterion every open neighborhood $U \ni y$ satisfies $U \cap \{x\} \ne \emptyset$, that is, $x \in U$.

> continued in proofs/imp.skyscraper-stalks.en.2.md
