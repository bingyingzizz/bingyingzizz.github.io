# separation schema　`ax.sep`
English entry · root `../`
[in graph](../#n=ax.sep)　·　[Chinese page (authoritative)](./ax.sep.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 2 · axiom · cluster The ZFC Axioms (`set.zfc`) · Set Theory

## Statement · **draft**
For every formula $\varphi (x, p)$ of the language of set theory (where $p$ denotes any finite list of parameters and $A,B$ are fresh variables not occurring in the formula), the following is an axiom:

$$\forall p \forall A \exists B \forall x [ x \in B \leftrightarrow  ( x \in A \wedge  \varphi(x, p) ) ]$$

Such a $B$ is a subset of $A$. It is unique by the axiom of extensionality and is denoted by $B = \{ x \in A : \varphi (x, p) \}$. This schema is also called the subset axiom schema.

> continued in nodes/ax.sep.en.2.md
