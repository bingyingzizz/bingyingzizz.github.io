# imp.cantor · implication · draft translation

def.power-set + ax.sep + ax.pair ⇒ thm.cantor

Rule out surjectivity using the diagonal set

**① $\#A \le \#\mathcal{P}(A)$.** For $a\in A$, the pairing axiom gives the singleton $\{a\}$, a subset of $A$. The map $a \mapsto \{a\}$ is an injection from $A$ to $\mathcal{P}(A)$ because $\{a\} = \{a'\} \implies a = a'$.

**② No surjection $f : A \to \mathcal{P}(A)$ exists.** Suppose one exists. Use the separation schema to take the diagonal set

$$D := \{ a \in A : a \notin f(a) \}$$

It is a subset of $A$, so $D \in \mathcal{P}(A)$. By surjectivity there exists $a_0 \in A$ with $f(a_0) = D$.

**③ Contradiction.** Examine whether $a_0$ belongs to $D$:

> continued in proofs/imp.cantor.en.2.md
