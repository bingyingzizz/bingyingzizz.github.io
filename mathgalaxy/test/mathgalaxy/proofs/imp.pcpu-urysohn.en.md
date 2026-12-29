# imp.pcpu-urysohn · implication · draft translation

lem.shrink + lem.urysohn + def.partition-of-unity + ax.choice + def.locally-finite-family + def.t1-space + def.normal-space ⇒ prop.normal-partition-unity

Shrink twice to control supports, then use a two-element cover to separate closed sets

**Construct a partition of unity from normality.** Let $(V_i)$ be a locally finite open cover. Apply `lem.shrink` twice in succession in the normal space to obtain open covers $(W_i),(O_i)$ with the same index set, such that

$$\overline{O_i}\subseteq W_i\subseteq\overline{W_i}\subseteq V_i.$$

> continued in proofs/imp.pcpu-urysohn.en.2.md
