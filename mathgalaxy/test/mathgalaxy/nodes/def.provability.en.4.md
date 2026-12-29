# provability　`def.provability`
English entry · root `../`
[in graph](../#n=def.provability)　·　[Chinese page (authoritative)](./def.provability.md)

1. **Modus ponens:** infer $\theta$ from $\psi$ and $\psi\to\theta$, taking the union of the dependencies of both lines.
2. **Generalization:** infer $\forall x\,\psi$ from $\psi$, provided $x$ does not occur freely in any premise on which the line depends. Dependencies are unchanged.

Tracing back from the last line along the applied rules and retaining only lines reached gives a derivation of the same final line. It cites exactly the premises on which the final line depends. Hence $\Gamma\vdash\varphi$ if and only if there exists a derivation ending in $\varphi$ with final dependencies all belonging to $\Gamma$.

> continued in nodes/def.provability.en.5.md
