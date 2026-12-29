# Substitution lemma　`lem.semantic-substitution`
English entry · root `../`
[in graph](../#n=lem.semantic-substitution)　·　[Chinese page (authoritative)](./lem.semantic-substitution.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 9 · lemma · cluster First-Order Languages and Formulas (`logic.fol`) · Mathematical Logic

## Statement · **draft**
Let $s$ be an assignment in structure $\mathfrak A$, $t$ a term, and $x$ a variable.

**Terms.** For every term $u$, $(u[t/x])^{\mathfrak A}[s]=u^{\mathfrak A}[s[x\mapsto t^{\mathfrak A}[s]]]$.

**Formulas.** If $t$ is free for $x$ in $\varphi$, then
$$\mathfrak A\models(\varphi[t/x])[s]\iff\mathfrak A\models\varphi[s[x\mapsto t^{\mathfrak A}[s]]].$$

> continued in nodes/lem.semantic-substitution.en.2.md
