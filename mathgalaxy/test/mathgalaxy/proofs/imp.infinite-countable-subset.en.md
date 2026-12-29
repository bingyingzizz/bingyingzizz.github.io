# imp.infinite-countable-subset · implication · draft translation

def.countable-choice + def.finite-set + prop.finite-set-laws + thm.induction + prop.at-most-countable-criteria + prop.dedekind-infinite ⇒ prop.infinite-countable-subset

Choose an injection for each finite length, concatenate in order and remove repetitions

Let $X$ be infinite and let $I_n$ be the set of all injections $n\to X$.

**Each $I_n$ is nonempty.** Induct on $n$. $I_0$ contains the empty map. If $s\in I_n$, since $X$ is not equinumerous with $n$, $s$ is not surjective. Choose an element outside the image of $s$ as the value at $n$, obtaining an element of $I_{n+1}$.

> continued in proofs/imp.infinite-countable-subset.en.2.md
