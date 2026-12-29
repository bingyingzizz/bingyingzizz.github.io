# imp.lex-continuous-topos-morphism · implication · draft translation

prop.continuous-functor-adjoint + def.morphism-of-sites + def.topos-morphism + prop.kan-extension-exists + prop.filtered-exact + thm.sheafification + thm.sheaf-descent ⇒ prop.lex-continuous-topos-morphism

Expressing pointwise Kan extension as filtered colimits

**Left exactness.** By `prop.continuous-functor-adjoint`, $f^{-1}=a'\operatorname{Lan}_{g^{\mathrm{op}}}i$. The inclusion $i$ preserves limits, and by `thm.sheafification`, $a'$ preserves finite limits, so only left Kan extension needs checking. By the pointwise formula in `prop.kan-extension-exists`, its value at $X'$ is the colimit of $P(X)$ over the opposite of the comma category $X'\downarrow g$, indexed by arrows $v:X'\to g(X)$.

> continued in proofs/imp.lex-continuous-topos-morphism.en.2.md
