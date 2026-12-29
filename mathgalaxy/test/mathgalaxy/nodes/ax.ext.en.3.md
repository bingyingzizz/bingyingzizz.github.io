# extensionality　`ax.ext`
English entry · root `../`
[in graph](../#n=ax.ext)　·　[Chinese page (authoritative)](./ax.ext.md)

$$\forall A \forall B [ \forall x ( x \in A \leftrightarrow  x \in B ) \to A = B ]$$

The converse direction ($A = B \to$ the elements are exactly the same) holds automatically in first-order logic with equality, which is why the axiom is often written with $\leftrightarrow$. It guarantees that describing a set by a condition determines it uniquely, so a notation such as $\{ x \in A : \varphi (x) \}$ is never ambiguous.

## Notes · **reviewed**
The axiom of extensionality states that two sets with the same elements must be equal; a condition on elements alone cannot establish that a corresponding set exists. Existence of $\{x\in A:\varphi(x)\}$ is supplied by `ax.sep`.

> continued in nodes/ax.ext.en.4.md
