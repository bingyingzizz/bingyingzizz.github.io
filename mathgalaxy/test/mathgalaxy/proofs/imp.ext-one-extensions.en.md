# imp.ext-one-extensions · implication · reviewed translation

prop.ext-is-rhom + def.projective-object + def.fibered-product + def.split-exact + thm.five-lemma + def.abelian-category ⇒ prop.ext-one-extensions

Represent extensions by the cokernel of an injective embedding, then pull back along a representing morphism

Take a short exact sequence $0\to N\xrightarrow i I\xrightarrow q C\to0$ with $I$ injective. Splicing on an injective resolution $C\to J^0\to J^1\to\cdots$ of $C$ gives an injective resolution of $N$. Applying $\operatorname{Hom}(M,-)$ to it, the degree-one cocycles are exactly the maps that factor through $C\hookrightarrow J^0$, so by `prop.ext-is-rhom`
$$\operatorname{Ext}^1(M,N)\cong\operatorname{Hom}(M,C)/q_*\operatorname{Hom}(M,I).$$

> continued in proofs/imp.ext-one-extensions.en.2.md
