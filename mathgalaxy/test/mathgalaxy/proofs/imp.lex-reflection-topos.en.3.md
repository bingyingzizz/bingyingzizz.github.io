# imp.lex-reflection-topos · implication · draft translation

Given a small diagram $D_j\to X$ and a morphism $Y\to X$, put $P=\varinjlim_j iD_j$, with induced morphism $P\to iX$. Pointwise in presheaves,
$$P\times_{iX}iY\simeq\varinjlim_j(iD_j\times_{iX}iY).$$
This holds because colimits of sets over a fixed base are computed fiberwise, and pullback simply reindexes the fibers. Apply $a$, using preservation of pullbacks and $ai\simeq1$, to obtain universality in the sense of `def.universal-colimit`. Coproducts of presheaves are disjoint pointwise. Since $a$ preserves initial objects and pullbacks, it preserves monomorphisms (by the diagonal into the self-pullback), as well as the condition that different summands have initial intersection.

> continued in proofs/imp.lex-reflection-topos.en.4.md
