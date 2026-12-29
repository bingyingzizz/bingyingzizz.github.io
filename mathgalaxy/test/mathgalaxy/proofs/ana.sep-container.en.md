# ana.sep-container · analogy · draft translation

thm.product ~ thm.omega

A common proof strategy of finding an ambient set and then applying Separation

These two proofs have **exactly the same structure**; only the objects being selected differ.

**Constructing $\omega$.** The axiom of infinity gives an inductive set $I$, which already serves as the ambient set: **no power set is needed**. Use the axiom schema of separation on $I$ to **select** the elements that belong to every inductive subset. This gives the least family closed under the required conditions.

**Constructing $A \times B$.** First use the power set axiom to form $\mathcal{P}(\mathcal{P}(A \cup B))$. Then **select** the elements of the form $(a,b)$ with $a\in A$ and $b\in B$.

> continued in proofs/ana.sep-container.en.2.md
