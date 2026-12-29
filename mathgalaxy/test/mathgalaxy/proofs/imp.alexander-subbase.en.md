# imp.alexander-subbase · implication · draft translation

lem.zorn + def.topology-base + def.compact ⇒ lem.alexander-subbase

Extend an open cover lacking a finite subcover to a maximal one

Every open cover of a compact space has a finite subcover, including subbasis covers. Conversely assume every subbasis cover has a finite subcover, but some open cover $\mathcal U$ does not.

Order by inclusion the families of open sets containing $\mathcal U$ and still lacking a finite subcover. The empty chain has upper bound $\mathcal U$. The union of a nonempty chain still covers the space, and any finite collection of its members lies in one family in the chain, so cannot cover the space. By `lem.zorn` choose a maximal element $\mathcal M$.

> continued in proofs/imp.alexander-subbase.en.2.md
