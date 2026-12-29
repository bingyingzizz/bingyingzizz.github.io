# imp.lex-reflection-topos · implication · draft translation

The category of presheaves on a small category is locally small, so its full subcategory $\mathcal T$ is locally small as well. By `thm.presheaf-limits-colimits` and `prop.reflective-limits`, $\mathcal T$ has finite limits and small colimits. The inclusion preserves the former, while the latter are obtained by computing in presheaves and then applying $a$. By the adjunction and `lem.yoneda`,
$$\operatorname{Hom}_{\mathcal T}(a h_c,X)\simeq(iX)(c).$$
Two distinct natural transformations must differ at some element of some object. Thus all the $a h_c$ satisfy the condition in `def.generator` and form a small set of generators.

> continued in proofs/imp.lex-reflection-topos.en.3.md
