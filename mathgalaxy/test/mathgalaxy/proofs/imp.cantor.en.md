# imp.cantor · implication · draft translation

def.power-set + ax.sep + ax.pair ⇒ thm.cantor

Rule out surjectivity using the diagonal set

**① $\#A \le \#\mathcal{P}(A)$.** For $a\in A$, the pairing axiom gives the singleton $\{a\}$, which is a subset of $A$. The map $a \mapsto \{a\}$ is an injection from $A$ to $\mathcal{P}(A)$, because $\{a\} = \{a'\} \implies a = a'$.

**② There is no surjection $f : A \to \mathcal{P}(A)$.** Suppose there were one. Use the separation schema to form the diagonal set

$$D := \{ a \in A : a \notin f(a) \}$$

This is a subset of $A$, so $D \in \mathcal{P}(A)$. By surjectivity, there is $a_0 \in A$ with $f(a_0) = D$.

**③ Contradiction.** Ask whether $a_0$ belongs to $D$:

> continued in proofs/imp.cantor.en.2.md
